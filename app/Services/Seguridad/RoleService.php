<?php

namespace App\Services\Seguridad;

use Illuminate\Http\Request;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleService
{
    /**
     * Todos los permisos existentes, para pintar la matriz en el frontend.
     */
    public function permisosDisponibles()
    {
        return Permission::select('id', 'name', 'guard_name')->orderBy('name')->get();
    }

    public function listado(Request $request): array
    {
        $query = Role::with('permissions:id,name,guard_name')->withCount('users');

        if ($request->filled('search')) {
            $query->where('name', 'ILIKE', "%{$request->search}%");
        }

        $perPage = 10;
        $currentPage = $request->page ?? 1;

        return [
            'roles' => $query->orderBy('name')->paginate($perPage, ['*'], 'page', $currentPage),
            'permisosDisponibles' => $this->permisosDisponibles(),
            'search' => $request->input('search', ''),
        ];
    }

    public function crear(array $validated): Role
    {
        $role = Role::create([
            'name' => $validated['name'],
            'guard_name' => 'web',
        ]);

        $role->syncPermissions(
            Permission::whereIn('id', $validated['permissions'] ?? [])->get()
        );

        return $role;
    }

    public function actualizar(Role $role, array $validated): Role
    {
        $role->update(['name' => $validated['name']]);

        $role->syncPermissions(
            Permission::whereIn('id', $validated['permissions'] ?? [])->get()
        );

        return $role->fresh('permissions');
    }

    /**
     * Elimina el rol de forma definitiva (la tabla roles de Spatie no tiene
     * soft deletes). Spatie desvincula automáticamente sus permisos y a los
     * usuarios que lo tenían asignado mediante las claves foráneas en cascada
     * de sus propias migraciones.
     */
    public function eliminar(Role $role): void
    {
        $role->delete();
    }
}
