<?php

namespace App\Http\Controllers\Software;

use App\Http\Controllers\Controller;
use App\Http\Requests\Software\StoreLicenciaRequest;
use App\Http\Requests\Software\UpdateLicenciaRequest;
use App\Models\Equipo;
use App\Models\Licencia;
use App\Services\Software\AsignacionLicencias;
use App\Services\Software\LicenciaService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\Rule;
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
            new Middleware('permission:inventario.licencias.ver', only: ['index', 'equipos', 'candidatos']),
            new Middleware('permission:inventario.licencias.crear', only: ['store']),
            new Middleware('permission:inventario.licencias.editar', only: ['update', 'asignarEquipos', 'liberarEquipo']),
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
            'usuario_id' => $request->user()->id,
            'ip' => $request->ip(),
        ]);

        return response()->json(['clave' => $this->service->revelarClave($licencia)]);
    }

    /** Equipos que usan la licencia (para "Ver detalles"). */
    public function equipos(Licencia $licencia, AsignacionLicencias $asignacion): JsonResponse
    {
        return response()->json([
            'equipos' => $asignacion->equiposDe($licencia),
            'puestos' => $licencia->cantidad_puestos,
        ]);
    }

    /** Equipos con el software instalado que todavía no usan esta licencia. */
    public function candidatos(Request $request, Licencia $licencia, AsignacionLicencias $asignacion): JsonResponse
    {
        return response()->json(['equipos' => $asignacion->candidatos($licencia, $request->string('q')->trim()->toString())]);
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

    public function asignarEquipos(Request $request, Licencia $licencia, AsignacionLicencias $asignacion): RedirectResponse
    {
        $datos = $request->validate([
            'equipos' => ['required', 'array', 'min:1'],
            'equipos.*' => ['integer', 'distinct', Rule::exists('equipos', 'id')],
        ], ['equipos.required' => 'Elige al menos un equipo.']);

        $asignados = $asignacion->asignar($licencia, $datos['equipos']);

        return $this->toast($asignados === 1 ? 'Se asignó 1 equipo a la licencia.' : "Se asignaron {$asignados} equipos a la licencia.");
    }

    public function liberarEquipo(Licencia $licencia, Equipo $equipo, AsignacionLicencias $asignacion): RedirectResponse
    {
        $asignacion->liberar($licencia, $equipo);

        return $this->toast("{$equipo->etiqueta} ya no usa esta licencia.");
    }

    private function toast(string $mensaje): RedirectResponse
    {
        Inertia::flash('toast', ['type' => 'success', 'message' => $mensaje]);

        return back();
    }
}
