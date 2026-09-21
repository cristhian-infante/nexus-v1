<?php

namespace App\Http\Controllers\Inventario;

use App\Http\Controllers\Controller;
use App\Http\Requests\Inventario\FirmasUsuarios\StoreFirmaUsuarioRequest;
use App\Http\Requests\Inventario\FirmasUsuarios\UpdateFirmaUsuarioRequest;
use App\Models\FirmaUsuario;
use App\Services\Inventario\FirmasUsuarios\FirmaUsuarioService;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;
use Inertia\Response;

class FirmaUsuarioController extends Controller implements HasMiddleware
{
    public function __construct(
        protected FirmaUsuarioService $service,
    ) {}

    public static function middleware(): array
    {
        return [
            new Middleware('permission:inventario.firmas-usuarios.ver', only: ['index']),
            new Middleware('permission:inventario.firmas-usuarios.crear', only: ['store']),
            new Middleware('permission:inventario.firmas-usuarios.editar', only: ['update', 'cambiarEstado']),
            new Middleware('permission:inventario.firmas-usuarios.eliminar', only: ['destroy']),
            new Middleware('permission:inventario.firmas-usuarios.ver-papelera', only: ['trashed']),
            new Middleware('permission:inventario.firmas-usuarios.restaurar', only: ['restore']),
        ];
    }

    // =========================================================
    //  LECTURA
    // =========================================================

    public function index(Request $request): Response
    {
        return Inertia::render(
            'inventario/firmas-usuarios/index',
            $this->service->listar($request)
        );
    }

    public function trashed(Request $request): Response
    {
        return Inertia::render(
            'inventario/firmas-usuarios/trashed',
            $this->service->listarEliminadas($request)
        );
    }

    // =========================================================
    //  ESCRITURA
    // =========================================================

    public function store(StoreFirmaUsuarioRequest $request)
    {
        $datos = $request->validated();

        $this->service->crear($datos, $datos['firma_base64']);

        Inertia::flash('toast', [
            'type'    => 'success',
            'message' => 'Firma registrada correctamente.',
        ]);

        return back();
    }

    public function update(UpdateFirmaUsuarioRequest $request, FirmaUsuario $firmaUsuario)
    {
        $datos = $request->validated();

        $this->service->actualizar(
            $firmaUsuario,
            $datos,
            $datos['firma_base64'] ?? null
        );

        Inertia::flash('toast', [
            'type'    => 'success',
            'message' => 'Firma actualizada correctamente.',
        ]);

        return back();
    }

    public function cambiarEstado(FirmaUsuario $firmaUsuario)
    {
        $this->service->cambiarEstado($firmaUsuario);

        Inertia::flash('toast', [
            'type'    => 'success',
            'message' => 'Estado actualizado correctamente.',
        ]);

        return back();
    }

    // =========================================================
    //  ELIMINAR / RESTAURAR (SOLO SOFT DELETE)
    // =========================================================

    public function destroy(FirmaUsuario $firmaUsuario)
    {
        $this->service->eliminar($firmaUsuario, auth()->id());

        Inertia::flash('toast', [
            'type'    => 'success',
            'message' => 'Firma enviada a la papelera.',
        ]);

        return back();
    }

    public function restore($id)
    {
        $firma = FirmaUsuario::onlyTrashed()->findOrFail($id);

        $this->service->restaurar($firma);

        Inertia::flash('toast', [
            'type'    => 'success',
            'message' => 'Firma restaurada.',
        ]);

        return back();
    }

    public function buscarUsuarios(Request $request): \Illuminate\Http\JsonResponse
    {
        $q = trim($request->input('q', ''));

        if (strlen($q) < 2) {
            return response()->json([]);
        }

        $usuarios = \App\Models\User::query()
            ->whereDoesntHave('firmaUsuario', fn($q2) => $q2->whereNull('deleted_at'))
            ->where(function ($sub) use ($q) {
                $sub->where('name', 'ILIKE', "%{$q}%")
                    ->orWhere('email', 'ILIKE', "%{$q}%")
                    ->orWhereHas('persona', function ($p) use ($q) {
                        $p->where('numero_documento', 'ILIKE', "%{$q}%")
                        ->orWhere('nombres', 'ILIKE', "%{$q}%")
                        ->orWhere('apellidos', 'ILIKE', "%{$q}%");
                    });
            })
            ->with('persona:id,numero_documento,nombres,apellidos')
            ->limit(20)
            ->get(['id', 'name', 'email', 'persona_id'])
            ->map(fn($u) => [
                'id'               => $u->id,
                'name'             => $u->name,
                'email'            => $u->email,
                'numero_documento' => $u->persona?->numero_documento,
                'nombres'          => $u->persona?->nombres,
                'apellidos'        => $u->persona?->apellidos,
            ]);

        return response()->json($usuarios);
    }
}