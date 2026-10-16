<?php

namespace App\Http\Controllers\Operaciones;

use App\Http\Controllers\Controller;
use App\Http\Requests\Operaciones\Vacaciones\ActualizarVacacionRequest;
use App\Http\Requests\Operaciones\Vacaciones\AprobarVacacionRequest;
use App\Http\Requests\Operaciones\Vacaciones\MotivoVacacionRequest;
use App\Http\Requests\Operaciones\Vacaciones\RegistrarVacacionRequest;
use App\Http\Requests\Operaciones\Vacaciones\SubirFormatoVacacionRequest;
use App\Models\Vacacion;
use App\Services\Vacaciones\VacacionConsultas;
use App\Services\Vacaciones\VacacionService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * Vacaciones de los colaboradores. Los permisos dependen de cada vacación (el colaborador ve y
 * sube su formato; quien gestiona las revisa), por eso se validan con VacacionPolicy.
 */
class VacacionesController extends Controller
{
    public function __construct(
        private VacacionService $service,
        private VacacionConsultas $consultas,
    ) {}

    /** Todas las vacaciones; quien no gestiona vacaciones va a las suyas. */
    public function index(Request $request): Response|RedirectResponse
    {
        if ($request->user()->cannot('viewAny', Vacacion::class)) {
            return to_route('operaciones.vacaciones.mias');
        }

        return Inertia::render('operaciones/vacaciones/Index', $this->consultas->listar($request, $request->user()));
    }

    public function mias(Request $request): Response
    {
        return Inertia::render('operaciones/vacaciones/Mias', $this->consultas->mias($request->user()));
    }

    public function store(RegistrarVacacionRequest $request): RedirectResponse
    {
        Gate::authorize('create', Vacacion::class);

        $vacacion = $this->service->registrar($request->validated(), $request->user());

        $this->aviso("Vacaciones {$vacacion->codigo} registradas. Le pedimos su formato al colaborador.");

        return to_route('operaciones.vacaciones.show', $vacacion);
    }

    public function show(Request $request, Vacacion $vacacion): Response
    {
        Gate::authorize('view', $vacacion);

        return Inertia::render('operaciones/vacaciones/Show', $this->consultas->detalle($vacacion, $request->user()));
    }

    public function update(ActualizarVacacionRequest $request, Vacacion $vacacion): RedirectResponse
    {
        Gate::authorize('update', $vacacion);

        $this->service->actualizar($vacacion, $request->validated(), $request->user());
        $this->aviso('Vacaciones actualizadas.');

        return back();
    }

    public function subirFormato(SubirFormatoVacacionRequest $request, Vacacion $vacacion): RedirectResponse
    {
        Gate::authorize('view', $vacacion);
        Gate::authorize('subirFormato', $vacacion);

        $this->service->subirFormato($vacacion, $request->file('formato'), $request->user());
        $this->aviso('Formato enviado. Te avisaremos cuando lo revisen.');

        return back();
    }

    public function aprobar(AprobarVacacionRequest $request, Vacacion $vacacion): RedirectResponse
    {
        Gate::authorize('update', $vacacion);

        $this->service->aprobar($vacacion, $request->user(), $request->file('firmado'));
        $this->aviso('Formato firmado: las vacaciones quedaron aprobadas.');

        return back();
    }

    public function observar(MotivoVacacionRequest $request, Vacacion $vacacion): RedirectResponse
    {
        Gate::authorize('update', $vacacion);

        $this->service->observar($vacacion, $request->validated('motivo'), $request->user());
        $this->aviso('Formato devuelto al colaborador con tu observación.');

        return back();
    }

    public function anular(MotivoVacacionRequest $request, Vacacion $vacacion): RedirectResponse
    {
        Gate::authorize('update', $vacacion);

        $this->service->anular($vacacion, $request->validated('motivo'), $request->user());
        $this->aviso('Vacaciones anuladas.');

        return back();
    }

    public function liquidar(Request $request, Vacacion $vacacion): RedirectResponse
    {
        Gate::authorize('update', $vacacion);

        $this->service->liquidar($vacacion, $request->user());
        $this->aviso('Vacaciones marcadas como liquidadas.');

        return back();
    }

    public function negras(Request $request, Vacacion $vacacion): RedirectResponse
    {
        Gate::authorize('update', $vacacion);

        $this->service->marcarNegras($vacacion, $request->user());
        $this->aviso('Vacaciones marcadas como negras.');

        return back();
    }

    /** El formato vigente (el firmado si existe); ?original=1 baja el que subió el colaborador. */
    public function descargarFormato(Request $request, Vacacion $vacacion): StreamedResponse
    {
        Gate::authorize('view', $vacacion);

        $original = $request->boolean('original');
        $ruta = $this->service->rutaParaDescargar($vacacion, $original);
        abort_if($ruta === null, 404, 'Formato no encontrado');

        $firmado = ! $original && $vacacion->tiene_formato_firmado;
        $nombre = 'Vacaciones '.$vacacion->codigo.($firmado ? ' (firmado)' : '').'.'.pathinfo($ruta, PATHINFO_EXTENSION);

        return Storage::disk(Vacacion::DISCO)->download($ruta, $nombre);
    }

    public function destroy(Vacacion $vacacion): RedirectResponse
    {
        Gate::authorize('delete', $vacacion);

        $vacacion->delete();
        $this->aviso('Vacaciones eliminadas.');

        return to_route('operaciones.vacaciones.index');
    }

    private function aviso(string $mensaje): void
    {
        Inertia::flash('toast', ['type' => 'success', 'message' => $mensaje]);
    }
}
