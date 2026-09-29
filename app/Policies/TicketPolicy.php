<?php

namespace App\Policies;

use App\Enums\EstadoTicket;
use App\Models\Ticket;
use App\Models\User;

/**
 * Quién hace qué con un ticket.
 *
 * - Quien reporta ve y comenta los suyos; cuando está resuelto, confirma o lo reabre.
 * - TI (ver-todos) abre cualquiera, pero abrir no es gestionar.
 * - Gestionar (estado, prioridad, solución, notas internas) es de quien lo tiene asignado
 *   (atender) o de quien reparte.
 * - Asignar y cerrar a mano es solo de quien reparte: el cierre normal lo da el usuario al confirmar.
 */
class TicketPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can('soporte.tickets.crear') || $user->can('soporte.tickets.ver-todos');
    }

    public function create(User $user): bool
    {
        return $user->can('soporte.tickets.crear');
    }

    public function view(User $user, Ticket $ticket): bool
    {
        return $ticket->creador_id === $user->id || $user->can('soporte.tickets.ver-todos');
    }

    public function gestionar(User $user, Ticket $ticket): bool
    {
        return $user->can('soporte.tickets.repartir')
            || ($user->can('soporte.tickets.atender') && $ticket->asignado_id === $user->id);
    }

    /** Un técnico toma un ticket que aún nadie atiende. */
    public function tomar(User $user, Ticket $ticket): bool
    {
        return $user->can('soporte.tickets.atender')
            && $ticket->asignado_id === null
            && $ticket->estado->esActivo();
    }

    public function asignar(User $user, Ticket $ticket): bool
    {
        return $user->can('soporte.tickets.repartir') && $ticket->estado !== EstadoTicket::Cerrado;
    }

    public function cerrar(User $user, Ticket $ticket): bool
    {
        return $user->can('soporte.tickets.repartir');
    }

    /** Ver las notas internas: todo TI, nunca quien solo reporta. */
    public function verNotasInternas(User $user, Ticket $ticket): bool
    {
        return $user->can('soporte.tickets.ver-todos') || $this->gestionar($user, $ticket);
    }

    /**
     * Comentan quien reportó y quien gestiona. Nadie en un ticket cerrado; en uno resuelto,
     * quien reportó ya no comenta: confirma o reabre con el motivo.
     */
    public function comentar(User $user, Ticket $ticket): bool
    {
        if ($ticket->estado === EstadoTicket::Cerrado) {
            return false;
        }

        if ($this->gestionar($user, $ticket)) {
            return true;
        }

        return $ticket->creador_id === $user->id && $ticket->estado !== EstadoTicket::Resuelto;
    }

    public function confirmar(User $user, Ticket $ticket): bool
    {
        return $ticket->creador_id === $user->id && $ticket->estado === EstadoTicket::Resuelto;
    }

    /** Cerrar no es enterrar: si el problema vuelve, se sigue en el mismo hilo. */
    public function reabrir(User $user, Ticket $ticket): bool
    {
        return $ticket->creador_id === $user->id
            && in_array($ticket->estado, [EstadoTicket::Resuelto, EstadoTicket::Cerrado], true);
    }
}
