<?php

namespace App\Http\Controllers\Seguridad;

use App\Http\Controllers\Controller;
use App\Http\Requests\Seguridad\Roles\StoreRoleRequest;
use App\Http\Requests\Seguridad\Roles\UpdateRoleRequest;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;
use Spatie\Permission\Models\Role;
use App\Services\Seguridad\RoleService;

class RoleController extends Controller implements HasMiddleware
{
    public function __construct(private readonly RoleService $roles)
    {
    }

    public static function middleware(): array
    {
        return [
            new Middleware('permission:seguridad.roles.ver', only: ['index']),
            new Middleware('permission:seguridad.roles.crear', only: ['store']),
            new Middleware('permission:seguridad.roles.editar', only: ['update']),
            new Middleware('permission:seguridad.roles.eliminar', only: ['destroy']),
        ];
    }

    public function index(Request $request)
    {
        return Inertia::render('seguridad/roles/index', $this->roles->listado($request));
    }

    public function store(StoreRoleRequest $request)
    {
        try {
            $this->roles->crear($request->validated());

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => 'Rol creado exitosamente.',
            ]);

            return redirect()->route('seguridad.roles.index');
        } catch (\Exception $e) {
            \Log::error('Error al crear rol: ' . $e->getMessage());

            return redirect()->back()
                ->withErrors(['error' => 'Ocurrió un error al crear el rol: ' . $e->getMessage()])
                ->withInput();
        }
    }

    public function update(UpdateRoleRequest $request, Role $role)
    {
        try {
            $this->roles->actualizar($role, $request->validated());

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => 'Rol actualizado exitosamente.',
            ]);

            return redirect()->route('seguridad.roles.index');
        } catch (\Exception $e) {
            \Log::error('Error al actualizar rol: ' . $e->getMessage());
            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Ocurrió un error al actualizar el rol: ' . $e->getMessage(),
            ]);

            return redirect()->back()->withInput();
        }
    }

    public function destroy(Role $role)
    {
        $this->roles->eliminar($role);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Rol eliminado exitosamente.',
        ]);

        return redirect()->route('seguridad.roles.index');
    }
}
