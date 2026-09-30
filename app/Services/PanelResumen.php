<?php

namespace App\Services;

use App\Enums\EstadoSolicitud;
use App\Enums\EstadoTicket;
use App\Models\Equipo_Software;
use App\Models\Licencia;
use App\Models\Solicitud;
use App\Models\Ticket;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;

/**
 * Lo que el dashboard muestra además del inventario: mesa de ayuda, solicitudes y licencias.
 * Cada bloque sale solo si el usuario tiene el permiso que le corresponde.
 */
class PanelResumen
{
    private const RECIENTES = 5;

    /**
     * @return array<string, mixed>
     */
    public function para(User $user): array
    {
        return [
            'acciones' => [
                'crear_ticket' => $user->can('soporte.tickets.crear'),
                'crear_solicitud' => $user->can('soporte.solicitudes.crear'),
            ],
            'mios' => $this->mios($user),
            'soporte' => $user->can('soporte.tickets.atender') ? $this->soporte($user) : null,
            'solicitudesTi' => $user->can('soporte.solicitudes.atender') ? $this->solicitudesTi() : null,
            'licencias' => $user->can('inventario.licencias.ver') ? $this->licencias() : null,
        ];
    }

    /**
     * Lo de todos: sus tickets, sus solicitudes y lo que le toca aprobar o responder.
     *
     * @return array<string, mixed>
     */
    private function mios(User $user): array
    {
        $misTickets = Ticket::query()->where('creador_id', $user->id);

        return [
            'tickets_activos' => (clone $misTickets)->activos()->count(),
            'tickets_esperando_respuesta' => (clone $misTickets)->where('estado', EstadoTicket::EsperandoUsuario)->count(),
            'tickets_por_confirmar' => (clone $misTickets)->where('estado', EstadoTicket::Resuelto)->count(),
            'solicitudes_en_curso' => Solicitud::query()->where('solicitante_id', $user->id)
                ->whereIn('estado', [EstadoSolicitud::PendJefe, EstadoSolicitud::PendGerencia, EstadoSolicitud::Aprobada, EstadoSolicitud::EnAtencion])
                ->count(),
            'solicitudes_por_aprobar' => Solicitud::query()->porAprobarDe($user)->count(),
            'tickets' => $this->listaTickets((clone $misTickets)->activos()->latest('updated_at')),
            'solicitudes' => Solicitud::query()
                ->where('solicitante_id', $user->id)
                ->latest()
                ->limit(self::RECIENTES)
                ->get()
                ->map(fn (Solicitud $s) => $this->resumenSolicitud($s)),
        ];
    }

    /**
     * La mesa de ayuda para quien atiende tickets.
     *
     * @return array<string, mixed>
     */
    private function soporte(User $user): array
    {
        return [
            'abiertos' => Ticket::query()->activos()->count(),
            'sin_asignar' => Ticket::query()->activos()->whereNull('asignado_id')->count(),
            'vencidos' => Ticket::query()->vencidos()->count(),
            'mis_asignados' => Ticket::query()->activos()->where('asignado_id', $user->id)->count(),
            'creados_hoy' => Ticket::query()->whereDate('created_at', today())->count(),
            'resueltos_semana' => Ticket::query()->where('resuelto_at', '>=', now()->subDays(7))->count(),
            // Los míos primero por el plazo que vence antes
            'cola' => $this->listaTickets(
                Ticket::query()->activos()->where('asignado_id', $user->id)
                    ->orderByRaw('vence_resolucion_at IS NULL')
                    ->orderBy('vence_resolucion_at')
            ),
        ];
    }

    /** @return array{por_atender: int, en_atencion: int} */
    private function solicitudesTi(): array
    {
        return [
            'por_atender' => Solicitud::query()->where('estado', EstadoSolicitud::Aprobada)->count(),
            'en_atencion' => Solicitud::query()->where('estado', EstadoSolicitud::EnAtencion)->count(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function licencias(): array
    {
        $activas = Licencia::query()->where('estado', true);

        return [
            'por_vencer' => (clone $activas)->vigencia(['por_vencer'])->count(),
            'vencidas' => (clone $activas)->vigencia(['vencida'])->count(),
            'instalaciones_sin_licencia' => Equipo_Software::query()
                ->whereNull('licencia_id')
                ->whereIn('software_id', Licencia::query()->select('software_id'))
                ->count(),
            'proximas' => (clone $activas)
                ->whereNotNull('fecha_vencimiento')
                ->where('fecha_vencimiento', '<=', now()->addDays(Licencia::DIAS_POR_VENCER))
                ->with('software:id,nombre,nombre_mostrar,version')
                ->orderBy('fecha_vencimiento')
                ->limit(self::RECIENTES)
                ->get()
                ->map(fn (Licencia $l) => [
                    'id' => $l->id,
                    'software' => $l->software?->nombre_completo ?? 'Software eliminado',
                    'fecha_vencimiento' => $l->fecha_vencimiento?->toDateString(),
                    'dias_para_vencer' => $l->dias_para_vencer,
                    'vigencia' => $l->vigencia,
                ]),
        ];
    }

    /**
     * @param  Builder<Ticket>  $query
     * @return Collection<int, array<string, mixed>>
     */
    private function listaTickets($query)
    {
        return $query->with('categoria:id,nombre,icono')
            ->limit(self::RECIENTES)
            ->get()
            ->map(fn (Ticket $t) => [
                'id' => $t->id,
                'codigo' => $t->codigo,
                'titulo' => $t->titulo,
                'estado' => $t->estado->value,
                'estado_label' => $t->estado->etiqueta(),
                'prioridad' => $t->prioridad->value,
                'prioridad_label' => $t->prioridad->etiqueta(),
                'categoria' => $t->categoria?->nombre,
                'vence_resolucion_at' => $t->vence_resolucion_at?->toIso8601String(),
                'actualizado_at' => $t->updated_at?->toIso8601String(),
            ]);
    }

    /** @return array<string, mixed> */
    private function resumenSolicitud(Solicitud $s): array
    {
        return [
            'id' => $s->id,
            'codigo' => $s->codigo,
            'persona' => $s->persona_nombre,
            'estado' => $s->estado->value,
            'estado_label' => $s->estado->etiqueta(),
            'creada_at' => $s->created_at?->toIso8601String(),
        ];
    }
}
