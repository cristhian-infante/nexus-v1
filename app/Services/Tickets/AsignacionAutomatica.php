<?php

namespace App\Services\Tickets;

use App\Models\PerfilTecnico;
use App\Models\Ticket;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;

/**
 * Elige al técnico que recibe un ticket nuevo.
 *
 *   Ticket (sede → zona, categoría)
 *     candidatos = técnicos activos y disponibles que:
 *       • atienden la CATEGORÍA
 *       • cubren la ZONA de la sede (un técnico sin zonas cubre todas)
 *       • no son quien reportó (no se asigna a sí mismo)
 *     ├── hay candidatos ──► el de menos tickets activos
 *     └── ninguno ─────────► queda sin asignar y lo reparte el Jefe
 *
 * La aplicación con responsable se resuelve antes, en TicketService::crear: manda sobre la zona.
 */
class AsignacionAutomatica
{
    public function elegirTecnico(Ticket $ticket): ?User
    {
        $zonaId = $ticket->sede?->zona_id;

        $perfiles = PerfilTecnico::query()
            ->where('disponible', true)
            ->whereHas('usuario', fn (Builder $q) => $q->where('estado', true)->whereKeyNot($ticket->creador_id))
            ->whereHas('categorias', fn (Builder $q) => $q->whereKey($ticket->categoria_id))
            ->where(function (Builder $q) use ($zonaId) {
                $q->whereDoesntHave('zonas');
                if ($zonaId) {
                    $q->orWhereHas('zonas', fn (Builder $z) => $z->whereKey($zonaId));
                }
            })
            ->with('usuario')
            ->get();

        // Un perfil puede quedar huérfano si al usuario le quitaron el rol: solo técnicos de verdad
        $tecnicos = $perfiles->pluck('usuario')->filter(fn (?User $u) => $u?->can('soporte.tickets.atender'));
        if ($tecnicos->isEmpty()) {
            return null;
        }

        $carga = Ticket::query()
            ->activos()
            ->whereIn('asignado_id', $tecnicos->pluck('id'))
            ->selectRaw('asignado_id, count(*) as total')
            ->groupBy('asignado_id')
            ->pluck('total', 'asignado_id');

        return $tecnicos
            ->sortBy(fn (User $u) => [(int) ($carga[$u->id] ?? 0), $u->id])
            ->first();
    }
}
