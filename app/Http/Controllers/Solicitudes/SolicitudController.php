<?php

namespace App\Http\Controllers\Solicitudes;

use App\Http\Controllers\Controller;
use App\Http\Requests\Solicitudes\StoreSolicitudRequest;
use App\Models\Asignacion;
use App\Models\Solicitud;
use App\Models\User;
use App\Rules\TecnicoActivo;
use App\Services\Solicitudes\SolicitudConsultas;
use App\Services\Solicitudes\SolicitudService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Solicitudes de accesos y equipos. Los permisos dependen de la solicitud (quién la pidió, a quién
 * le toca aprobar), por eso se validan con SolicitudPolicy.
 */
class SolicitudController extends Controller
{
    public function __construct(
        protected SolicitudService $service,
        protected SolicitudConsultas $consultas,
    ) {}

    public function index(Request $request): Response
    {
        return Inertia::render('soporte/solicitudes/Index', $this->consultas->listar($request, $request->user()));
    }

    public function create(Request $request): Response
    {
        Gate::authorize('create', Solicitud::class);

        return Inertia::render('soporte/solicitudes/Create', $this->consultas->formulario($request->user()));
    }

    public function store(StoreSolicitudRequest $request): RedirectResponse
    {
        Gate::authorize('create', Solicitud::class);

        $solicitud = $this->service->crear($request->validated(), $request->user());

        $mensaje = $solicitud->autoaprobada
            ? "Solicitud {$solicitud->codigo} registrada y aprobada: pasó directo a TI."
            : "Solicitud {$solicitud->codigo} enviada para aprobación.";
        Inertia::flash('toast', ['type' => 'success', 'message' => $mensaje]);

        return to_route('soporte.solicitudes.show', $solicitud);
    }

    public function show(Request $request, Solicitud $solicitud): Response
    {
        Gate::authorize('view', $solicitud);

        return Inertia::render('soporte/solicitudes/Show', $this->consultas->detalle($solicitud, $request->user()));
    }

    // =========================================================
    //  APROBACIÓN
    // =========================================================

    public function aprobar(Request $request, Solicitud $solicitud): RedirectResponse
    {
        Gate::authorize('aprobar', $solicitud);
        $datos = $request->validate(['comentario' => ['nullable', 'string', 'max:1000']]);

        $this->service->aprobar($solicitud, $request->user(), $datos['comentario'] ?? null);

        return $this->toast("Aprobaste la solicitud {$solicitud->codigo}.");
    }

    public function rechazar(Request $request, Solicitud $solicitud): RedirectResponse
    {
        Gate::authorize('aprobar', $solicitud);
        $datos = $request->validate(
            ['motivo' => ['required', 'string', 'min:5', 'max:1000']],
            ['motivo.required' => 'Indica el motivo del rechazo: quien la pidió necesita saber qué corregir.'],
        );

        $this->service->rechazar($solicitud, $request->user(), $datos['motivo']);

        return $this->toast("Rechazaste la solicitud {$solicitud->codigo}.");
    }

    public function cancelar(Request $request, Solicitud $solicitud): RedirectResponse
    {
        Gate::authorize('cancelar', $solicitud);

        $this->service->cancelar($solicitud, $request->user());

        return $this->toast("Cancelaste la solicitud {$solicitud->codigo}.");
    }

    // =========================================================
    //  ATENCIÓN DE TI
    // =========================================================

    /** Tomarla uno mismo o asignarla a otro técnico. */
    public function tomar(Request $request, Solicitud $solicitud): RedirectResponse
    {
        Gate::authorize('atender', $solicitud);
        $datos = $request->validate(['tecnico_id' => ['nullable', 'integer', new TecnicoActivo(permiso: 'soporte.solicitudes.atender')]]);

        $tecnico = isset($datos['tecnico_id']) ? User::find($datos['tecnico_id']) : null;
        $this->service->tomar($solicitud, $request->user(), $tecnico);

        return $this->toast($tecnico && $tecnico->id !== $request->user()->id
            ? "{$solicitud->codigo} asignada a {$tecnico->name}."
            : "Tomaste la solicitud {$solicitud->codigo}.");
    }

    public function completar(Request $request, Solicitud $solicitud): RedirectResponse
    {
        Gate::authorize('completar', $solicitud);
        $datos = $request->validate(['notas' => ['nullable', 'string', 'max:5000']]);

        $this->service->completar($solicitud, $request->user(), $datos['notas'] ?? null);

        return $this->toast("Solicitud {$solicitud->codigo} completada.");
    }

    public function vincularAsignacion(Request $request, Solicitud $solicitud, Asignacion $asignacion): RedirectResponse
    {
        Gate::authorize('atender', $solicitud);
        abort_if($asignacion->solicitud_id && $asignacion->solicitud_id !== $solicitud->id, 422, 'La asignación ya pertenece a otra solicitud.');

        $this->service->vincularAsignacion($solicitud, $asignacion, $request->user());

        return $this->toast('Asignación vinculada.');
    }

    public function desvincularAsignacion(Request $request, Solicitud $solicitud, Asignacion $asignacion): RedirectResponse
    {
        Gate::authorize('atender', $solicitud);
        abort_unless($asignacion->solicitud_id === $solicitud->id, 404);

        $this->service->vincularAsignacion($solicitud, $asignacion, $request->user(), vincular: false);

        return $this->toast('Asignación desvinculada.');
    }

    private function toast(string $mensaje): RedirectResponse
    {
        Inertia::flash('toast', ['type' => 'success', 'message' => $mensaje]);

        return back();
    }
}
