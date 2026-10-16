<?php

namespace App\Services\Inventario;

use App\Models\Acta;
use App\Models\Asignacion;
use App\Models\Equipo;
use App\Models\Software;
use App\Services\Inventario\Equipos\RevisionMacService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Pagination\LengthAwarePaginator;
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

    /** Asignaciones sin acta por página */
    public const POR_PAGINA_SIN_ACTA = 15;

    public function __construct(private RevisionMacService $revisionMac) {}

    /**
     * @return array<string, mixed>
     */
    public function resumen(?string $busquedaSinActa = null): array
    {
        return [
            'macs' => $this->revisionMac->contarEquiposConProblemas(),
            'series' => $this->seriesRepetidas(),
            'licencias' => $this->licenciasExcedidas(),
            'sinActa' => $this->asignacionesSinActaFirmada($busquedaSinActa),
            // Sin la búsqueda: el contador del resumen no cambia al buscar
            'totalSinActa' => $this->consultaSinActaFirmada()->count(),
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
     * (no tienen acta, o sigue pendiente o fue rechazada), paginadas y las más recientes primero.
     * La búsqueda filtra por etiqueta del equipo, nombre o DNI de la persona.
     *
     * @return LengthAwarePaginator<int, array{id: int, equipo: ?string, persona: ?string, fecha_asignacion: ?string, acta: ?string, codigo_acta: ?string}>
     */
    public function asignacionesSinActaFirmada(?string $busqueda = null): LengthAwarePaginator
    {
        $busqueda = trim((string) $busqueda);

        return $this->consultaSinActaFirmada()
            ->when($busqueda !== '', fn ($q) => $q->where(fn ($q) => $q
                ->whereHas('equipo', fn ($e) => $e->whereLike('etiqueta', "%{$busqueda}%"))
                ->orWhereHas('persona', fn ($p) => $p
                    ->whereLike('nombres', "%{$busqueda}%")
                    ->orWhereLike('apellidos', "%{$busqueda}%")
                    ->orWhereLike('numero_documento', "%{$busqueda}%"))))
            ->with(['equipo:id,etiqueta', 'persona', 'actas'])
            ->orderByDesc('fecha_asignacion')
            ->orderByDesc('id')
            ->paginate(self::POR_PAGINA_SIN_ACTA)
            ->withQueryString()
            ->through(function (Asignacion $asignacion) {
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
     * @return Builder<Asignacion>
     */
    private function consultaSinActaFirmada(): Builder
    {
        return Asignacion::query()
            ->vigentes()
            ->where('fecha_asignacion', '<', now()->subDays(self::DIAS_PARA_FIRMAR))
            ->whereDoesntHave('actas', fn ($q) => $q
                ->whereIn('tipo_documento', [Acta::TIPO_ENTREGA, Acta::TIPO_VENTA])
                ->where('estado_aprobacion', Acta::ESTADO_APROBADO))
            ->whereHas('equipo');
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
