<?php

namespace App\Services\Reportes;

use App\Enums\EstadoSolicitud;
use App\Enums\EstadoTicket;
use App\Enums\GrupoTicket;
use App\Enums\PrioridadTicket;
use App\Models\Sede;
use App\Models\Solicitud;
use App\Models\SolicitudHistorial;
use App\Models\Ticket;
use App\Models\TicketCategoria;
use App\Models\TicketHistorial;
use App\Models\User;
use Carbon\CarbonInterface;
use Carbon\CarbonPeriod;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;

/**
 * Métricas de la mesa de ayuda para un período.
 *
 * Los tiempos se calculan en PHP y no en SQL a propósito: restar fechas en la base se escribe
 * distinto en PostgreSQL (producción) y SQLite (tests), y el volumen (cientos de tickets al mes)
 * no justifica dos versiones de cada consulta.
 *
 * Criterio de cada número:
 * - "Creados" cuenta por fecha de registro; "resueltos", por fecha de resolución (un ticket de
 *   marzo resuelto en abril cuenta como resuelto en abril).
 * - Cumplimiento de plazo: de los resueltos en el período que tenían plazo, cuántos antes del límite.
 * - Tiempo de resolución: registro → resolución, sin el tiempo en pausa (esperando al usuario).
 */
class ReporteSoporte
{
    /** Hasta este largo la serie va por día; más, por semana (una barra por día ilegible). */
    private const DIAS_SERIE_DIARIA = 62;

    private const COLUMNAS = [
        'id', 'grupo', 'numero', 'titulo', 'estado', 'prioridad', 'categoria_id', 'sede_id', 'creador_id', 'asignado_id',
        'created_at', 'primera_respuesta_at', 'vence_respuesta_at', 'vence_resolucion_at', 'resuelto_at', 'cerrado_at',
        'segundos_en_pausa', 'cerrado_por_silencio',
    ];

    /**
     * @return array<string, mixed>
     */
    public function generar(CarbonInterface $desde, CarbonInterface $hasta, ?GrupoTicket $grupo = null): array
    {
        [$inicio, $fin] = [$desde->copy()->startOfDay(), $hasta->copy()->endOfDay()];

        $creados = $this->tickets($grupo)->whereBetween('created_at', [$inicio, $fin])->get(self::COLUMNAS);
        $resueltos = $this->tickets($grupo)->whereBetween('resuelto_at', [$inicio, $fin])->get(self::COLUMNAS);

        return [
            'periodo' => ['desde' => $inicio->toDateString(), 'hasta' => $fin->toDateString()],
            'kpis' => $this->kpis($creados, $resueltos, $inicio, $fin, $grupo),
            'serie' => $this->serie($creados, $resueltos, $inicio, $fin),
            'porCategoria' => $this->porCategoria($creados),
            'porPrioridad' => $this->porPrioridad($creados),
            'porZona' => $this->porZona($creados),
            'porTecnico' => $this->porTecnico($creados, $resueltos, $grupo),
            'solicitudes' => $this->solicitudes($inicio, $fin),
        ];
    }

    /**
     * Tickets del período para exportar, con sus relaciones.
     *
     * @return Collection<int, Ticket>
     */
    public function ticketsParaExportar(CarbonInterface $desde, CarbonInterface $hasta, ?GrupoTicket $grupo = null): Collection
    {
        return $this->tickets($grupo)
            ->whereBetween('created_at', [$desde->copy()->startOfDay(), $hasta->copy()->endOfDay()])
            ->with(['categoria:id,nombre', 'sede:id,nombre', 'creador:id,name', 'asignado:id,name'])
            ->orderBy('created_at')
            ->get();
    }

    /**
     * @return Collection<int, Solicitud>
     */
    public function solicitudesParaExportar(CarbonInterface $desde, CarbonInterface $hasta): Collection
    {
        return Solicitud::query()
            ->whereBetween('created_at', [$desde->copy()->startOfDay(), $hasta->copy()->endOfDay()])
            ->with(['solicitante:id,name', 'area:id,nombre', 'tecnico:id,name', 'correo', 'siga.accesos', 'sap', 'ia', 'equipo'])
            ->orderBy('created_at')
            ->get();
    }

    // =========================================================

    private function tickets(?GrupoTicket $grupo): Builder
    {
        return Ticket::query()->when($grupo, fn (Builder $q) => $q->where('grupo', $grupo->value));
    }

    /**
     * @param  Collection<int, Ticket>  $creados
     * @param  Collection<int, Ticket>  $resueltos
     * @return array<string, int|float|null>
     */
    private function kpis(Collection $creados, Collection $resueltos, CarbonInterface $inicio, CarbonInterface $fin, ?GrupoTicket $grupo): array
    {
        $conPlazoResolucion = $resueltos->filter(fn (Ticket $t) => $t->vence_resolucion_at);
        $conPlazoRespuesta = $creados->filter(fn (Ticket $t) => $t->vence_respuesta_at && $t->primera_respuesta_at);

        $reabiertos = TicketHistorial::query()
            ->where('campo', 'estado')
            ->whereIn('valor_anterior', [EstadoTicket::Resuelto->etiqueta(), EstadoTicket::Cerrado->etiqueta()])
            ->whereBetween('created_at', [$inicio, $fin])
            ->when($grupo, fn (Builder $q) => $q->whereHas('ticket', fn (Builder $t) => $t->where('grupo', $grupo->value)))
            ->distinct()
            ->count('ticket_id');

        return [
            'creados' => $creados->count(),
            'resueltos' => $resueltos->count(),
            'abiertos' => $this->tickets($grupo)->activos()->count(),
            'vencidos' => $this->tickets($grupo)->vencidos()->count(),
            'sin_asignar' => $this->tickets($grupo)->activos()->whereNull('asignado_id')->count(),
            'cumplimiento_resolucion' => $this->porcentaje($conPlazoResolucion, fn (Ticket $t) => $t->resuelto_at->lte($t->vence_resolucion_at)),
            'cumplimiento_respuesta' => $this->porcentaje($conPlazoRespuesta, fn (Ticket $t) => $t->primera_respuesta_at->lte($t->vence_respuesta_at)),
            'prom_primera_respuesta_min' => $this->promedio($creados, fn (Ticket $t) => $t->primera_respuesta_at ? $t->created_at->diffInMinutes($t->primera_respuesta_at) : null),
            'prom_resolucion_min' => $this->promedio($resueltos, fn (Ticket $t) => $this->minutosResolucion($t)),
            'reabiertos' => $reabiertos,
            'cerrados_silencio' => $this->tickets($grupo)->where('cerrado_por_silencio', true)->whereBetween('cerrado_at', [$inicio, $fin])->count(),
        ];
    }

    /**
     * Creados y resueltos por día (o por semana en períodos largos).
     *
     * @return array{agrupacion: string, puntos: list<array{fecha: string, creados: int, resueltos: int}>}
     */
    private function serie(Collection $creados, Collection $resueltos, CarbonInterface $inicio, CarbonInterface $fin): array
    {
        $semanal = $inicio->diffInDays($fin) > self::DIAS_SERIE_DIARIA;
        $clave = fn (CarbonInterface $f) => ($semanal ? $f->copy()->startOfWeek() : $f)->toDateString();

        $porCreacion = $creados->countBy(fn (Ticket $t) => $clave($t->created_at));
        $porResolucion = $resueltos->countBy(fn (Ticket $t) => $clave($t->resuelto_at));

        $periodo = CarbonPeriod::create($semanal ? $inicio->copy()->startOfWeek() : $inicio, $semanal ? '1 week' : '1 day', $fin);

        $puntos = [];
        foreach ($periodo as $dia) {
            $fecha = $dia->toDateString();
            $puntos[] = ['fecha' => $fecha, 'creados' => (int) ($porCreacion[$fecha] ?? 0), 'resueltos' => (int) ($porResolucion[$fecha] ?? 0)];
        }

        return ['agrupacion' => $semanal ? 'semana' : 'dia', 'puntos' => $puntos];
    }

    /**
     * @return list<array{nombre: string, total: int}>
     */
    private function porCategoria(Collection $creados): array
    {
        $nombres = TicketCategoria::pluck('nombre', 'id');

        return $creados->countBy('categoria_id')
            ->map(fn (int $total, $id) => ['nombre' => $nombres[$id] ?? 'Sin categoría', 'total' => $total])
            ->sortByDesc('total')->values()->all();
    }

    /**
     * @return list<array{prioridad: string, nombre: string, total: int}>
     */
    private function porPrioridad(Collection $creados): array
    {
        $conteo = $creados->countBy(fn (Ticket $t) => $t->prioridad->value);

        return collect(PrioridadTicket::cases())
            ->reverse()
            ->map(fn (PrioridadTicket $p) => ['prioridad' => $p->value, 'nombre' => $p->etiqueta(), 'total' => (int) ($conteo[$p->value] ?? 0)])
            ->values()->all();
    }

    /**
     * @return list<array{nombre: string, total: int}>
     */
    private function porZona(Collection $creados): array
    {
        $zonas = Sede::with('zona:id,nombre')->get(['id', 'zona_id'])->mapWithKeys(fn (Sede $s) => [$s->id => $s->zona?->nombre]);

        return $creados->countBy(fn (Ticket $t) => ($t->sede_id ? $zonas[$t->sede_id] ?? null : null) ?? 'Sin zona')
            ->map(fn (int $total, string $nombre) => ['nombre' => $nombre, 'total' => $total])
            ->sortByDesc('total')->values()->all();
    }

    /**
     * Carga y desempeño por técnico.
     *
     * @return list<array<string, mixed>>
     */
    private function porTecnico(Collection $creados, Collection $resueltos, ?GrupoTicket $grupo): array
    {
        $ids = $creados->pluck('asignado_id')->merge($resueltos->pluck('asignado_id'))->filter()->unique();
        $tecnicos = User::permission('soporte.tickets.atender')->where('estado', true)->pluck('name', 'id')
            ->union(User::whereIn('id', $ids)->pluck('name', 'id'));

        $abiertos = $this->tickets($grupo)->activos()->whereNotNull('asignado_id')
            ->selectRaw('asignado_id, count(*) as total')->groupBy('asignado_id')->pluck('total', 'asignado_id');

        return $tecnicos->map(function (string $nombre, int $id) use ($creados, $resueltos, $abiertos) {
            $suyos = $resueltos->where('asignado_id', $id);
            $conPlazo = $suyos->filter(fn (Ticket $t) => $t->vence_resolucion_at);

            return [
                'id' => $id,
                'nombre' => $nombre,
                'asignados' => $creados->where('asignado_id', $id)->count(),
                'resueltos' => $suyos->count(),
                'abiertos' => (int) ($abiertos[$id] ?? 0),
                'cumplimiento' => $this->porcentaje($conPlazo, fn (Ticket $t) => $t->resuelto_at->lte($t->vence_resolucion_at)),
                'prom_resolucion_min' => $this->promedio($suyos, fn (Ticket $t) => $this->minutosResolucion($t)),
            ];
        })->sortByDesc(fn (array $t) => [$t['resueltos'], $t['abiertos']])->values()->all();
    }

    /**
     * @return array<string, mixed>
     */
    private function solicitudes(CarbonInterface $inicio, CarbonInterface $fin): array
    {
        $creadas = Solicitud::query()
            ->whereBetween('created_at', [$inicio, $fin])
            ->withExists(['correo', 'siga', 'sap', 'ia', 'equipo'])
            ->get(['id', 'estado', 'autoaprobada', 'created_at', 'aprobada_gerente_at', 'completada_at']);

        $aprobadas = Solicitud::query()->where('autoaprobada', false)->whereBetween('aprobada_gerente_at', [$inicio, $fin])->get(['created_at', 'aprobada_gerente_at']);
        $completadas = Solicitud::query()->whereBetween('completada_at', [$inicio, $fin])->whereNotNull('aprobada_gerente_at')->get(['aprobada_gerente_at', 'completada_at']);

        return [
            'creadas' => $creadas->count(),
            'completadas' => $completadas->count(),
            'rechazadas' => SolicitudHistorial::where('accion', 'rechazada')->whereBetween('created_at', [$inicio, $fin])->count(),
            'por_aprobar' => Solicitud::whereIn('estado', [EstadoSolicitud::PendJefe, EstadoSolicitud::PendGerencia])->count(),
            'por_atender' => Solicitud::whereIn('estado', [EstadoSolicitud::Aprobada, EstadoSolicitud::EnAtencion])->count(),
            'prom_aprobacion_min' => $this->promedio($aprobadas, fn (Solicitud $s) => $s->created_at->diffInMinutes($s->aprobada_gerente_at)),
            'prom_atencion_min' => $this->promedio($completadas, fn (Solicitud $s) => $s->aprobada_gerente_at->diffInMinutes($s->completada_at)),
            'porBloque' => collect(['correo' => 'Correo', 'siga' => 'SIGA', 'sap' => 'SAP', 'ia' => 'IA', 'equipo' => 'Equipos'])
                ->map(fn (string $nombre, string $bloque) => ['nombre' => $nombre, 'total' => $creadas->where("{$bloque}_exists", true)->count()])
                ->sortByDesc('total')->values()->all(),
        ];
    }

    private function minutosResolucion(Ticket $t): ?int
    {
        if (! $t->resuelto_at) {
            return null;
        }

        return max(0, (int) $t->created_at->diffInMinutes($t->resuelto_at) - intdiv($t->segundos_en_pausa, 60));
    }

    /**
     * @param  Collection<int, mixed>  $items
     */
    private function porcentaje(Collection $items, callable $cumple): ?float
    {
        return $items->isEmpty() ? null : round($items->filter($cumple)->count() * 100 / $items->count(), 1);
    }

    /**
     * @param  Collection<int, mixed>  $items
     */
    private function promedio(Collection $items, callable $valor): ?int
    {
        $valores = $items->map($valor)->filter(fn ($v) => $v !== null);

        return $valores->isEmpty() ? null : (int) round($valores->avg());
    }
}
