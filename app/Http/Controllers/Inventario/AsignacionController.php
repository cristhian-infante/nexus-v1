<?php

namespace App\Http\Controllers\Inventario;

use App\Http\Controllers\Controller;
use App\Http\Requests\Inventario\Asignaciones\AsignarEquipoRequest;
use App\Http\Requests\Inventario\Asignaciones\DevolverAsignacionRequest;
use App\Models\Asignacion;
use App\Models\Equipo;
use App\Models\Persona;
use App\Services\Inventario\Asignacion\AsignacionService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;
use Inertia\Response;

class AsignacionController extends Controller implements HasMiddleware
{
    public function __construct(
        protected AsignacionService $service,
    ) {}

    public static function middleware(): array
    {
        return [
            new Middleware('permission:inventario.asignaciones.ver', only: ['index', 'show']),
            new Middleware('permission:inventario.asignaciones.asignar', only: ['create', 'asignarEquipo']),
            new Middleware('permission:inventario.asignaciones.devolver', only: ['formularioDevolucion', 'devolver']),
            new Middleware('permission:inventario.asignaciones.ver-papelera', only: ['trashed']),
            new Middleware('permission:inventario.asignaciones.restaurar', only: ['restore']),
            new Middleware('permission:inventario.asignaciones.eliminar-definitivo', only: ['forceDelete']),
        ];
    }

    // =========================================================
    //  LECTURA
    // =========================================================

    public function index(Request $request): Response
    {
        return Inertia::render('inventario/asignaciones/Index', [
            'asignaciones' => $this->service->listar($request->only('search')),
            'countDeleted' => Asignacion::onlyTrashed()->count(),
            'search' => $request->search,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('inventario/asignaciones/Create', $this->service->datosParaFormulario());
    }

    public function show(Asignacion $asignacion): Response|JsonResponse
    {
        $asignacion->load([
            'equipo' => fn ($q) => $q->withTrashed(),
            'equipo.tipoActivo',
            'equipo.fabricante',
            'equipo.modelo',
            'equipo.empresa',
            'equipo.sede',
            'persona' => fn ($q) => $q->withTrashed(),
            'persona.empresa',
            'persona.cargo',
            'creador',
            'evidencias',
            'actaEntrega',
            'actaDevolucion',
            'actas',
        ]);

        // return response()->json([
        //     'asignacion' => $asignacion->toArray(),
        // ]);

        return Inertia::render('inventario/asignaciones/show', [
            'asignacion' => $asignacion->toArray(),
        ]);
    }

    public function trashed(Request $request): Response
    {
        return Inertia::render('inventario/asignaciones/trashed', [
            'asignaciones' => $this->service->listarEliminadas($request->only('search')),
            'search' => $request->search,
        ]);
    }

    // =========================================================
    //  ESCRITURA
    // =========================================================

    public function asignarEquipo(AsignarEquipoRequest $request)
    {
        $validated = $request->validated();

        $files = [
            'evidencias' => $request->file('evidencias') ?? [],
            'categorias' => $validated['evidencias_categorias'] ?? [],
            'notas' => $validated['evidencias_notas'] ?? [],
        ];

        $asignacion = $this->service->asignarEquipo(
            $validated,
            $files,
            $validated['checklist'] ?? []
        );

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => $asignacion->solicitud
                ? "Equipo asignado y registrado en la solicitud {$asignacion->solicitud->codigo}."
                : 'Equipo asignado correctamente.',
        ]);

        return redirect()->back();
    }

    public function formularioDevolucion(Asignacion $asignacion): Response
    {
        $asignacion->load([
            'equipo' => fn ($q) => $q->withTrashed(),
            'equipo.tipoActivo',
            'equipo.fabricante',
            'equipo.modelo',
            'equipo.empresa',
            'equipo.sede',
            'persona' => fn ($q) => $q->withTrashed(),
            'persona.empresa',
            'persona.cargo',
        ]);

        return Inertia::render('inventario/asignaciones/devolver', [
            'asignacion' => $asignacion->toArray(),
        ]);
    }

    public function devolver(DevolverAsignacionRequest $request, Asignacion $asignacion)
    {
        $validated = $request->validated();

        $files = [
            'evidencias' => $request->file('evidencias') ?? [],
            'categorias' => $validated['evidencias_categorias'] ?? [],
            'notas' => $validated['evidencias_notas'] ?? [],
        ];

        $this->service->devolver($asignacion, $validated, $files);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Equipo devuelto correctamente.',
        ]);

        return redirect()->route('inventario.equipos.show', $asignacion->equipo->etiqueta);
    }

    /** ¿La persona ya tiene un equipo del mismo tipo que el que se le va a asignar (?equipo_id=)? */
    public function verificarAsignacionActiva(Request $request, $personaId)
    {
        $persona = Persona::find($personaId);

        if (! $persona) {
            return response()->json(['message' => 'Persona no encontrada'], 404);
        }

        $tipoActivoId = $request->filled('equipo_id')
            ? Equipo::withTrashed()->whereKey($request->integer('equipo_id'))->value('tipo_activo_id')
            : null;

        $asignacionActiva = Asignacion::activaDelMismoTipo((int) $personaId, $tipoActivoId)
            ->with('equipo.tipoActivo:id,nombre')
            ->first();

        return response()->json([
            'tiene_asignacion' => ! is_null($asignacionActiva),
            'asignacion' => $asignacionActiva ? [
                'id' => $asignacionActiva->id,
                'equipo_etiqueta' => $asignacionActiva->equipo->etiqueta ?? null,
                'equipo_nombre' => $asignacionActiva->equipo->nombre ?? null,
                'tipo_activo' => $asignacionActiva->equipo?->tipoActivo?->nombre,
                'fecha_asignacion' => $asignacionActiva->fecha_asignacion->format('Y-m-d'),
            ] : null,
        ]);
    }

    // =========================================================
    //  ELIMINAR / RESTAURAR
    // =========================================================

    public function destroy(Asignacion $asignacion)
    {
        $this->service->eliminar($asignacion, auth()->id());

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Asignación enviada a la papelera.',
        ]);

        return back();
    }

    public function restore($id)
    {
        $asignacion = Asignacion::onlyTrashed()->findOrFail($id);
        $this->service->restaurar($asignacion);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Asignación restaurada.',
        ]);

        return back();
    }

    public function forceDelete($id)
    {
        $asignacion = Asignacion::onlyTrashed()->findOrFail($id);
        $this->service->eliminarDefinitivo($asignacion);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Asignación eliminada definitivamente.',
        ]);

        return back();
    }
}
