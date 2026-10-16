<?php

namespace App\Services\Inventario;

use App\Models\Acta;
use App\Models\Asignacion;
use App\Models\Equipo;
use App\Models\Software;
use App\Services\Inventario\Equipos\RevisionMacService;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * Revisiones de calidad de datos del inventario: lo que está mal cargado y conviene corregir.
 * Cada revisión devuelve la lista de casos; la página muestra cuántos hay y un enlace para corregirlos.
 */
class CalidadDatosService
{
    /** Asignaciones más nuevas que esto aún pueden estar esperando la firma: no se marcan */
    public const DIAS_PARA_FIRMAR = 7;

    /** Cuántas asignaciones sin acta se listan (el total se informa aparte) */
    public const LIMITE_SIN_ACTA = 100;

    public function __construct(private RevisionMacService $revisionMac) {}

    /**
     * @return array<string, mixed>
     */
    public function resumen(): array
    {
        $sinActa = $this->asignacionesSinActaFirmada();

        return [
            'macs' => $this->revisionMac->contarEquiposConProblemas(),
            'series' => $this->seriesRepetidas(),
            'licencias' => $this->licenciasExcedidas(),
            'sinActa' => [
                'total' => $sinActa->count(),
                'asignaciones' => $sinActa->take(self::LIMITE_SIN_ACTA)->values(),
            ],
            'software' => $this->softwareDuplicado(),
        ];
    }

    /**
     * Números de serie que se repiten entre equipos (sin distinguir mayúsculas, espacios ni guiones).
     *
     * @return Collection<int, array{serie: string, equipos: list<array{id: int, etiqueta: string, estado: string}>}>
     */
    public function seriesRepetidas(): Collection
    {
        return Equipo::query()
            ->whereNotNull('numero_serie')
            ->get(['id', 'etiqueta', 'estado', 'numero_serie'])
            ->groupBy(fn (Equipo $equipo) => strtoupper((string) preg_replace('/[\s\-_.]/', '', $equipo->numero_serie)))
            ->reject(fn (Collection $equipos, string $serie) => $serie === '' || $equipos->count() < 2)
            ->map(fn (Collection $equipos) => [
                'serie' => $equipos->first()->numero_serie,
                'equipos' => $equipos->sortBy('etiqueta')
                    ->map(fn (Equipo $equipo) => ['id' => $equipo->id, 'etiqueta' => $equipo->etiqueta, 'estado' => $equipo->estado])
                    ->values()
                    ->all(),
            ])
            ->sortBy('serie')
            ->values();
    }

    /**
     * Software con licencias registradas pero instalado en más equipos que los puestos que suman.
     *
     * @return Collection<int, array{id: int, nombre: string, tipo: string, instalaciones: int, puestos: int, exceso: int}>
     */
    public function licenciasExcedidas(): Collection
    {
        $puestos = DB::table('licencias')
            ->whereNull('deleted_at')
            ->where('estado', true)
            ->groupBy('software_id')
            ->selectRaw('software_id, SUM(cantidad_puestos) as puestos')
            ->pluck('puestos', 'software_id');

        if ($puestos->isEmpty()) {
            return collect();
        }

        $instalaciones = DB::table('equipo_software')
            ->join('equipos', 'equipos.id', '=', 'equipo_software.equipo_id')
            ->whereNull('equipo_software.deleted_at')
            ->whereNull('equipos.deleted_at')
            ->whereIn('equipo_software.software_id', $puestos->keys())
            ->groupBy('equipo_software.software_id')
            ->selectRaw('equipo_software.software_id, COUNT(*) as instalaciones')
            ->pluck('instalaciones', 'software_id');

        $excedidos = $instalaciones->filter(fn ($total, $softwareId) => (int) $total > (int) $puestos[$softwareId]);

        return Software::query()
            ->whereIn('id', $excedidos->keys())
            ->get()
            ->map(fn (Software $software) => [
                'id' => $software->id,
                'nombre' => $software->nombre_completo,
                'tipo' => $software->tipo->slug(),
                'instalaciones' => (int) $excedidos[$software->id],
                'puestos' => (int) $puestos[$software->id],
                'exceso' => (int) $excedidos[$software->id] - (int) $puestos[$software->id],
            ])
            ->sortByDesc('exceso')
            ->values();
    }

    /**
     * Asignaciones vigentes de hace más de DIAS_PARA_FIRMAR días cuya acta no está firmada
     * (no tienen acta, o sigue pendiente o fue rechazada). Las más recientes primero.
     *
     * @return Collection<int, array{id: int, equipo: ?string, persona: ?string, fecha_asignacion: ?string, acta: ?string, codigo_acta: ?string}>
     */
    public function asignacionesSinActaFirmada(): Collection
    {
        return Asignacion::query()
            ->vigentes()
            ->where('fecha_asignacion', '<', now()->subDays(self::DIAS_PARA_FIRMAR))
            ->whereDoesntHave('actas', fn ($q) => $q
                ->whereIn('tipo_documento', [Acta::TIPO_ENTREGA, Acta::TIPO_VENTA])
                ->where('estado_aprobacion', Acta::ESTADO_APROBADO))
            ->whereHas('equipo')
            ->with(['equipo:id,etiqueta', 'persona', 'actas'])
            ->orderByDesc('fecha_asignacion')
            ->get()
            ->map(function (Asignacion $asignacion) {
                $acta = $asignacion->actas
                    ->whereIn('tipo_documento', [Acta::TIPO_ENTREGA, Acta::TIPO_VENTA])
                    ->sortByDesc('id')
                    ->first();

                return [
                    'id' => $asignacion->id,
                    'equipo' => $asignacion->equipo?->etiqueta,
                    'persona' => $asignacion->persona?->nombre_completo,
                    'fecha_asignacion' => $asignacion->fecha_asignacion?->format('Y-m-d'),
                    'acta' => $acta?->estado_aprobacion,
                    'codigo_acta' => $acta?->codigo_documento,
                ];
            });
    }

    /**
     * Software registrado dos veces con el mismo nombre y versión, escrito distinto
     * (con o sin tildes, mayúsculas o espacios de más).
     *
     * @return Collection<int, array{tipo: string, registros: list<array{id: int, nombre: string, version: ?string}>}>
     */
    public function softwareDuplicado(): Collection
    {
        $normalizar = fn (?string $texto) => Str::of((string) $texto)->ascii()->lower()->squish()->toString();

        return Software::query()
            ->get(['id', 'tipo', 'nombre', 'nombre_mostrar', 'version'])
            ->groupBy(fn (Software $software) => $software->tipo->value.'|'.$normalizar($software->nombre).'|'.$normalizar($software->version))
            ->filter(fn (Collection $registros) => $registros->count() > 1)
            ->map(fn (Collection $registros) => [
                'tipo' => $registros->first()->tipo->slug(),
                'registros' => $registros->sortBy('id')
                    ->map(fn (Software $software) => ['id' => $software->id, 'nombre' => $software->nombre_completo, 'version' => $software->version])
                    ->values()
                    ->all(),
            ])
            ->values();
    }
}
