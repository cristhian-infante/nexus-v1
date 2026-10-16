<?php

namespace App\Http\Controllers\Seguridad;

use App\Http\Controllers\Controller;
use App\Http\Requests\Seguridad\Roles\AsignarRolesRequest;
use App\Http\Requests\Seguridad\Usuarios\StoreUsuarioRequest;
use App\Http\Requests\Seguridad\Usuarios\UpdateUsuarioRequest;
use App\Models\User;
use App\Services\Seguridad\DirectorioGraph;
use App\Services\Seguridad\SincronizadorUsuariosEntra;
use App\Services\Seguridad\UsuarioService;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;
use Spatie\Permission\Models\Role;

class UsuariosController extends Controller implements HasMiddleware
{
    public function __construct(private UsuarioService $service) {}

    public static function middleware(): array
    {
        return [
            new Middleware('permission:seguridad.usuarios.ver', only: ['index']),
            new Middleware('permission:seguridad.usuarios.ver-detalle', only: ['show']),
            new Middleware('permission:seguridad.usuarios.crear', only: ['create', 'store']),
            new Middleware('permission:seguridad.usuarios.editar', only: ['edit', 'update']),
            new Middleware('permission:seguridad.usuarios.eliminar', only: ['destroy']),
            new Middleware('permission:seguridad.usuarios.ver-papelera', only: ['trashed']),
            new Middleware('permission:seguridad.usuarios.restaurar', only: ['restore']),
            new Middleware('permission:seguridad.usuarios.eliminar-definitivo', only: ['forceDelete']),
            new Middleware('permission:seguridad.usuarios.cambiar-estado', only: ['toggleStatus']),
            new Middleware('permission:seguridad.usuarios.editar', only: ['asignarRoles']),
        ];
    }

    // =========================================
    //  LECTURA
    // =========================================

    public function index(Request $request)
    {
        $query = User::with('creador:id,name', 'actualizador:id,name', 'persona', 'roles');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'ILIKE', "%{$search}%")
                    ->orWhere('email', 'ILIKE', "%{$search}%");
            });
        }

        $usuarios = $query->latest()->paginate(10)->withQueryString();
        $countDeleted = User::onlyTrashed()->count();

        return Inertia::render('seguridad/usuarios/Index', [   // ✅ Mayúscula
            'usuarios' => $usuarios,
            'countDeleted' => $countDeleted,
            'search' => $request->search,
            ...$this->service->datosParaFormulario(),          // ✅ ESTO FALTABA
            'sincronizacion' => [
                'configurada' => app(DirectorioGraph::class)->configurado(),
                'ultima' => Cache::get(SincronizadorUsuariosEntra::CLAVE_ULTIMA),
            ],
        ]);
    }

    public function create()
    {
        return Inertia::render('seguridad/usuarios/Create', $this->service->datosParaFormulario());
    }

    public function show(Request $request, User $usuario)
    {
        $usuario->load(['persona.empresa', 'persona.sede', 'persona.cargo', 'roles', 'creador', 'actualizador']);

        return Inertia::render('seguridad/usuarios/Show', [    // ✅ Mayúscula
            'usuario' => $usuario,
            // El botón "Editar" abre el mismo formulario que la tabla: necesita sus catálogos
            ...($request->user()->can('seguridad.usuarios.editar') ? $this->service->datosParaFormulario() : []),
        ]);
    }

    /** No hay página de edición: se edita en el formulario del detalle, que se abre solo con ?editar=1. */
    public function edit(User $usuario)
    {
        return to_route('seguridad.usuarios.show', ['usuario' => $usuario, 'editar' => 1]);
    }

    public function trashed(Request $request)
    {
        $query = User::onlyTrashed()->with('eliminador:id,name');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'ILIKE', "%{$search}%")
                    ->orWhere('email', 'ILIKE', "%{$search}%");
            });
        }

        $usuarios = $query->latest('deleted_at')->paginate(10)->withQueryString();

        return Inertia::render('seguridad/usuarios/Trashed', [  // ✅ Mayúscula
            'usuarios' => $usuarios,
            'search' => $request->search,
        ]);
    }

    // =========================================
    //  ESCRITURA
    // =========================================

    public function store(StoreUsuarioRequest $request)
    {
        $this->service->crear($request->validated(), $request->user()->id);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Usuario creado correctamente.']);

        return to_route('seguridad.usuarios.index');
    }

    public function update(UpdateUsuarioRequest $request, User $usuario)
    {
        $this->service->actualizar($usuario, $request->validated(), $request->user()->id);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Usuario actualizado correctamente.']);

        // Vuelve a donde se editó: la lista o el detalle del usuario
        return back();
    }

    public function destroy(User $usuario)
    {
        $this->service->eliminar($usuario, auth()->id());

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Usuario enviado a la papelera.']);

        return back();
    }

    public function restore($id)
    {
        $usuario = User::onlyTrashed()->findOrFail($id);
        $this->service->restaurar($usuario);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Usuario restaurado.']);

        return back();
    }

    public function forceDelete($id)
    {
        $usuario = User::onlyTrashed()->findOrFail($id);
        $this->service->eliminarDefinitivo($usuario);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Usuario eliminado definitivamente.']);

        return back();
    }

    public function toggleStatus(User $usuario)
    {
        $usuario->update([
            'estado' => ! $usuario->estado,
            'actualizado_por' => auth()->id(),
        ]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Estado actualizado.']);

        return back();
    }

    public function asignarRoles(AsignarRolesRequest $request, User $usuario)
    {
        $roles = Role::whereIn('id', $request->validated('roles') ?? [])->get();
        $usuario->syncRoles($roles);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Roles actualizados.']);

        return back();
    }
}
