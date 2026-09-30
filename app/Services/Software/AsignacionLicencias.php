<?php

namespace App\Services\Software;

use App\Models\Equipo;
use App\Models\Equipo_Software;
use App\Models\Licencia;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

/**
 * Qué licencia usa cada instalación (equipo_software.licencia_id): cada instalación ocupa un puesto.
 *
 * Automático: al guardar un equipo, o al registrar o activar una licencia, las instalaciones sin
 * licencia toman una activa, no vencida y con puestos libres, empezando por la que vence antes.
 * Manual: desde el detalle de la licencia se asignan o liberan equipos.
 */
class AsignacionLicencias
{
    /** Asigna licencia a lo que tenga instalado el equipo y todavía no la tenga. */
    public function asignarAEquipo(Equipo $equipo): int
    {
        return Equipo_Software::query()
            ->where('equipo_id', $equipo->id)
            ->whereNull('licencia_id')
            ->get()
            ->groupBy('software_id')
            ->map(fn (Collection $filas, int|string $softwareId) => $this->repartir((int) $softwareId, $filas))
            ->sum();
    }

    /**
     * Reparte las licencias con puestos libres entre las instalaciones sin licencia.
     *
     * @return array<int, int> Instalaciones asignadas por software_id
     */
    public function asignarPendientes(?int $softwareId = null): array
    {
        $softwareIds = $softwareId
            ? [$softwareId]
            : Licencia::query()->where('estado', true)->distinct()->pluck('software_id')->all();

        $asignadas = [];
        foreach ($softwareIds as $id) {
            $filas = Equipo_Software::query()->where('software_id', $id)->whereNull('licencia_id')->orderBy('id')->get();
            $asignadas[$id] = $filas->isEmpty() ? 0 : $this->repartir($id, $filas);
        }

        return $asignadas;
    }

    /**
     * Asigna a mano esta licencia a equipos que tienen su software instalado. Si el equipo usaba
     * otra licencia del mismo software, pasa a usar esta.
     *
     * @param  list<int>  $equipoIds
     */
    public function asignar(Licencia $licencia, array $equipoIds): int
    {
        if (! $this->admiteInstalaciones($licencia)) {
            throw ValidationException::withMessages(['equipos' => 'La licencia está inactiva o vencida: no se le pueden asignar equipos.']);
        }

        return DB::transaction(function () use ($licencia, $equipoIds) {
            $filas = Equipo_Software::query()
                ->where('software_id', $licencia->software_id)
                ->whereIn('equipo_id', $equipoIds)
                ->where(fn ($q) => $q->whereNull('licencia_id')->orWhere('licencia_id', '!=', $licencia->id))
                ->pluck('id');

            $libres = $licencia->cantidad_puestos - $licencia->instalaciones()->count();
            if ($filas->count() > $libres) {
                throw ValidationException::withMessages([
                    'equipos' => "Solo quedan {$libres} puestos libres y elegiste {$filas->count()} equipos.",
                ]);
            }

            Equipo_Software::whereKey($filas)->update(['licencia_id' => $licencia->id]);

            return $filas->count();
        });
    }

    public function liberar(Licencia $licencia, Equipo $equipo): void
    {
        Equipo_Software::query()
            ->where('licencia_id', $licencia->id)
            ->where('equipo_id', $equipo->id)
            ->update(['licencia_id' => null]);
    }

    /** Si la licencia cambia de software, sus instalaciones ya no corresponden: se liberan. */
    public function liberarTodas(Licencia $licencia): void
    {
        Equipo_Software::query()->where('licencia_id', $licencia->id)->update(['licencia_id' => null]);
    }

    /**
     * Equipos que usan la licencia.
     *
     * @return Collection<int, array{id: int, etiqueta: string, nombre_pc: string|null, usuario: string|null}>
     */
    public function equiposDe(Licencia $licencia): Collection
    {
        return $this->resumenEquipos(
            Equipo::query()->whereHas('software', fn ($q) => $q->where('equipo_software.licencia_id', $licencia->id))
        );
    }

    /**
     * Equipos con el software de la licencia instalado que no la usan, para asignarla a mano.
     *
     * @return Collection<int, array{id: int, etiqueta: string, nombre_pc: string|null, usuario: string|null, otra_licencia: bool}>
     */
    public function candidatos(Licencia $licencia, ?string $busqueda): Collection
    {
        $instalaciones = Equipo_Software::query()
            ->where('software_id', $licencia->software_id)
            ->where(fn ($q) => $q->whereNull('licencia_id')->orWhere('licencia_id', '!=', $licencia->id));

        $query = Equipo::query()->whereIn('id', (clone $instalaciones)->select('equipo_id'));

        if (filled($busqueda)) {
            $query->where(function ($q) use ($busqueda) {
                $q->where('etiqueta', 'ILIKE', "%{$busqueda}%")
                    ->orWhere('nombre_pc', 'ILIKE', "%{$busqueda}%")
                    ->orWhereHas('asignacionActual.persona', fn ($p) => $p
                        ->where('nombres', 'ILIKE', "%{$busqueda}%")
                        ->orWhere('apellidos', 'ILIKE', "%{$busqueda}%"));
            });
        }

        $conOtraLicencia = (clone $instalaciones)->whereNotNull('licencia_id')->pluck('equipo_id')->flip();

        return $this->resumenEquipos($query->limit(20))
            ->map(fn (array $e) => [...$e, 'otra_licencia' => $conOtraLicencia->has($e['id'])]);
    }

    /**
     * @param  Builder<Equipo>  $query
     * @return Collection<int, array{id: int, etiqueta: string, nombre_pc: string|null, usuario: string|null}>
     */
    private function resumenEquipos($query): Collection
    {
        return $query
            ->with('asignacionActual.persona:id,nombres,apellidos')
            ->orderBy('etiqueta')
            ->get(['id', 'etiqueta', 'nombre_pc'])
            ->map(fn (Equipo $e) => [
                'id' => $e->id,
                'etiqueta' => $e->etiqueta,
                'nombre_pc' => $e->nombre_pc,
                'usuario' => ($p = $e->asignacionActual?->persona) ? trim("{$p->nombres} {$p->apellidos}") : null,
            ]);
    }

    /**
     * Licencia de cada software instalado en el equipo. Incluye los que no tienen licencia pero la
     * requieren o tienen licencias registradas, para que se note que les falta.
     *
     * @return list<array{software: string, licencia: array{id: int, tipo: string, fecha_vencimiento: string|null, vigencia: string}|null}>
     */
    public function licenciasDelEquipo(Equipo $equipo): array
    {
        $equipo->loadMissing('software');
        $licencias = Licencia::whereIn('id', $equipo->software->pluck('pivot.licencia_id')->filter())->get()->keyBy('id');
        $conLicencias = Licencia::whereIn('software_id', $equipo->software->pluck('id'))->distinct()->pluck('software_id')->flip();

        return $equipo->software
            ->filter(fn ($s) => $s->pivot->licencia_id || $s->requiere_licencia || $conLicencias->has($s->id))
            ->sortBy('nombre')
            ->map(function ($s) use ($licencias) {
                $licencia = $licencias->get($s->pivot->licencia_id);

                return [
                    'software' => $s->nombre_completo,
                    'licencia' => $licencia ? [
                        'id' => $licencia->id,
                        'tipo' => $licencia->tipo_licencia->etiqueta(),
                        'fecha_vencimiento' => $licencia->fecha_vencimiento?->toDateString(),
                        'vigencia' => $licencia->vigencia,
                    ] : null,
                ];
            })
            ->values()
            ->all();
    }

    /** @param  Collection<int, Equipo_Software>  $filas */
    private function repartir(int $softwareId, Collection $filas): int
    {
        $asignadas = 0;

        foreach ($this->conPuestosLibres($softwareId) as $licencia) {
            $lote = $filas->splice(0, $licencia->cantidad_puestos - $licencia->instalaciones_count);
            if ($lote->isEmpty()) {
                break;
            }

            Equipo_Software::whereKey($lote->pluck('id'))->update(['licencia_id' => $licencia->id]);
            $asignadas += $lote->count();
        }

        return $asignadas;
    }

    /** @return Collection<int, Licencia> Las que vencen antes primero; las perpetuas al final. */
    private function conPuestosLibres(int $softwareId): Collection
    {
        return Licencia::query()
            ->where('software_id', $softwareId)
            ->where('estado', true)
            ->where(fn ($q) => $q->whereNull('fecha_vencimiento')->orWhereDate('fecha_vencimiento', '>=', today()))
            ->withCount('instalaciones')
            ->orderByRaw('fecha_vencimiento IS NULL')
            ->orderBy('fecha_vencimiento')
            ->orderBy('id')
            ->get()
            ->filter(fn (Licencia $l) => $l->instalaciones_count < $l->cantidad_puestos)
            ->values();
    }

    private function admiteInstalaciones(Licencia $licencia): bool
    {
        return $licencia->estado && ($licencia->fecha_vencimiento === null || ! $licencia->fecha_vencimiento->isPast() || $licencia->fecha_vencimiento->isToday());
    }
}
