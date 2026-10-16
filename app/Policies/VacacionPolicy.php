<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Vacacion;

/**
 * - El colaborador ve sus vacaciones y sube su formato.
 * - operaciones.vacaciones.ver: ve las de todos.
 * - operaciones.vacaciones.crear: las registra.
 * - operaciones.vacaciones.editar: revisa y firma el formato, cambia fechas, anula y liquida.
 */
class VacacionPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can('operaciones.vacaciones.ver');
    }

    public function view(User $user, Vacacion $vacacion): bool
    {
        return $vacacion->user_id === $user->id || $user->can('operaciones.vacaciones.ver');
    }

    public function create(User $user): bool
    {
        return $user->can('operaciones.vacaciones.crear');
    }

    public function update(User $user, Vacacion $vacacion): bool
    {
        return $user->can('operaciones.vacaciones.editar');
    }

    /** El colaborador sube su formato; quien gestiona vacaciones también puede subirlo por él. */
    public function subirFormato(User $user, Vacacion $vacacion): bool
    {
        return $vacacion->user_id === $user->id || $user->can('operaciones.vacaciones.editar');
    }

    public function delete(User $user, Vacacion $vacacion): bool
    {
        return $user->can('operaciones.vacaciones.eliminar');
    }
}
