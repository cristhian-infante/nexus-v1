<?php

namespace App\Http\Controllers\Software;

use App\Http\Controllers\Controller;
use App\Http\Requests\Software\StoreLicenciaRequest;
use App\Http\Requests\Software\UpdateLicenciaRequest;
use App\Models\Licencia;
use App\Services\Software\LicenciaService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;

class LicenciaController extends Controller implements HasMiddleware
{
    public function __construct(
        protected LicenciaService $service,
    ) {}

    public static function middleware(): array
    {
        return [
            new Middleware('permission:inventario.licencias.ver', only: ['index']),
            new Middleware('permission:inventario.licencias.crear', only: ['store']),
            new Middleware('permission:inventario.licencias.editar', only: ['update']),
            new Middleware('permission:inventario.licencias.cambiar-estado', only: ['toggleStatus']),
            new Middleware('permission:inventario.licencias.eliminar', only: ['destroy']),
            new Middleware('permission:inventario.licencias.ver-papelera', only: ['trashed']),
            new Middleware('permission:inventario.licencias.restaurar', only: ['restore']),
            new Middleware('permission:inventario.licencias.eliminar-definitivo', only: ['forceDelete']),
            new Middleware('permission:inventario.licencias.ver-clave', only: ['revelarClave']),
        ];
    }

    // =========================================================
    //  LECTURA
    // =========================================================

    public function index(Request $request): Response
    {
        return Inertia::render('software/licencias/Index', $this->service->listar($request));
    }

    public function trashed(Request $request): Response
    {
        return Inertia::render('software/licencias/trashed/Index', $this->service->listarEliminadas($request));
    }

    /**
     * La clave no viaja en los listados: se pide aquí, con permiso propio, y queda registro en el log.
     */
    public function revelarClave(Request $request, Licencia $licencia): JsonResponse
    {
        Log::info('Clave de licencia consultada', [
            'licencia_id' => $licencia->id,
            'usuario_id'  => $request->user()->id,
            'ip'          => $request->ip(),
        ]);

        return response()->json(['clave' => $this->service->revelarClave($licencia)]);
    }

    // =========================================================
    //  ESCRITURA
    // =========================================================

    public function store(StoreLicenciaRequest $request): RedirectResponse
    {
        $this->service->crear($request->validated());

        return $this->toast('Licencia registrada correctamente.');
    }

    public function update(UpdateLicenciaRequest $request, Licencia $licencia): RedirectResponse
    {
        $this->service->actualizar($licencia, $request->validated());

        return $this->toast('Licencia actualizada correctamente.');
    }

    public function toggleStatus(Licencia $licencia): RedirectResponse
    {
        $this->service->cambiarEstado($licencia);

        return $this->toast($licencia->estado ? 'Licencia activada.' : 'Licencia desactivada.');
    }

    public function destroy(Licencia $licencia): RedirectResponse
    {
        $this->service->eliminar($licencia);

        return $this->toast('Licencia enviada a la papelera.');
    }

    public function restore(Licencia $licencia): RedirectResponse
    {
        $this->service->restaurar($licencia);

        return $this->toast('Licencia restaurada correctamente.');
    }

    public function forceDelete(Licencia $licencia): RedirectResponse
    {
        $this->service->eliminarDefinitivo($licencia);

        return $this->toast('Licencia eliminada permanentemente.');
    }

    private function toast(string $mensaje): RedirectResponse
    {
        Inertia::flash('toast', ['type' => 'success', 'message' => $mensaje]);

        return back();
    }
}
