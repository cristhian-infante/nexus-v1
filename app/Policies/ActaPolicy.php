<?php

namespace App\Policies;

use App\Models\Acta;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class ActaPolicy
{
    /**
     * Roles que pueden ver TODAS las actas (panel admin).
     */
    protected array $rolesAdmin = [
        'Super Administrador',
        'Administrador',
        'Gerente TI',
        'Jefe TI',
        'Coordinador Infraestructura',
        'Analista Infraestructura',
    ];

    /**
     * Roles que pueden regenerar actas rechazadas.
     */
    protected array $rolesRegenerar = [
        'Super Administrador',
        'Administrador',
        'Gerente TI',
        'Jefe TI',
    ];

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
     * - Roles admin/TI
     */
    public function view(User $user, Acta $acta): bool
    {
        // Admin/TI siempre pueden
        if ($user->hasAnyRole($this->rolesAdmin)) {
            return true;
        }

        // El beneficiario puede verla
        if ($acta->asignacion?->persona_id === $user->persona_id) {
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
        if (!$acta->estaPendiente()) {
            return Response::deny('Esta acta ya fue procesada.');
        }

        // Solo el beneficiario puede aprobar
        if ($acta->asignacion?->persona_id !== $user->persona_id) {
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
        if (!$user->hasPermissionTo('inventario.actas.regenerar')) {
            return Response::deny('No tienes permisos para regenerar actas.');
        }

        if (!$acta->estaRechazada()) {
            return Response::deny('Solo se pueden regenerar actas rechazadas.');
        }

        return Response::allow();
    }

    /**
     * ¿Puede crear actas manualmente?
     */
    public function create(User $user): bool
    {
        return $user->hasAnyRole($this->rolesAdmin);
    }

    /**
     * ¿Puede eliminar un acta?
     * Solo super-admin (las actas son documentos legales).
     */
    public function delete(User $user, Acta $acta): bool
    {
        return $user->hasRole('Super Administrador');
    }
}