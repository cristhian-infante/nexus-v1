<?php

namespace App\Policies;

use App\Models\Acta;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class ActaPolicy
{
    /**
     * ¿Puede ver el listado completo de actas (panel admin)?
     */
    public function viewAny(User $user): bool
    {
        return $user->hasPermissionTo('inventario.actas.ver-todas');
    }

    /**
     * ¿Puede ver esta acta específica?
     * - El beneficiario (dueño de la asignación)
     * - El que entregó/recibió el equipo
     * - Quien ve todas las actas (TI)
     */
    public function view(User $user, Acta $acta): bool
    {
        if ($user->can('inventario.actas.ver-todas')) {
            return true;
        }

        // El beneficiario puede verla
        if ($this->esBeneficiario($user, $acta)) {
            return true;
        }

        // El que entregó puede verla
        if ($acta->asignacion?->entregado_por === $user->id) {
            return true;
        }

        // El que recibió (en devoluciones) puede verla
        if ($acta->asignacion?->recibido_por === $user->id) {
            return true;
        }

        return false;
    }

    /**
     * ¿Puede aprobar esta acta?
     * Solo el beneficiario y solo si está PENDIENTE.
     */
    public function aprobar(User $user, Acta $acta): Response
    {
        if (! $acta->estaPendiente()) {
            return Response::deny('Esta acta ya fue procesada.');
        }

        // Solo el beneficiario puede aprobar
        if (! $this->esBeneficiario($user, $acta)) {
            return Response::deny('Solo el beneficiario puede aprobar esta acta.');
        }

        return Response::allow();
    }

    /**
     * ¿Puede rechazar esta acta?
     * Mismas reglas que aprobar.
     */
    public function rechazar(User $user, Acta $acta): Response
    {
        return $this->aprobar($user, $acta);
    }

    /**
     * ¿Puede regenerar un acta rechazada?
     */
    public function regenerar(User $user, Acta $acta): Response
    {
        if (! $user->hasPermissionTo('inventario.actas.regenerar')) {
            return Response::deny('No tienes permisos para regenerar actas.');
        }

        if (! $acta->estaRechazada()) {
            return Response::deny('Solo se pueden regenerar actas rechazadas.');
        }

        return Response::allow();
    }

    /** El dueño de la asignación del acta (un usuario sin persona vinculada nunca lo es). */
    private function esBeneficiario(User $user, Acta $acta): bool
    {
        return $user->persona_id !== null && $acta->asignacion?->persona_id === $user->persona_id;
    }
}
