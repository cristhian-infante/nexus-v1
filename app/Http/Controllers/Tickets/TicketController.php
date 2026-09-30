<?php

namespace App\Http\Controllers\Tickets;

use App\Http\Controllers\Controller;
use App\Http\Requests\Tickets\AsignarTicketRequest;
use App\Http\Requests\Tickets\GestionarTicketRequest;
use App\Http\Requests\Tickets\ReabrirTicketRequest;
use App\Http\Requests\Tickets\StoreTicketComentarioRequest;
use App\Http\Requests\Tickets\StoreTicketRequest;
use App\Models\Ticket;
use App\Models\TicketAdjunto;
use App\Services\Tickets\TicketService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * Mesa de ayuda. Los permisos dependen del ticket (quién lo reportó, a quién está asignado),
 * por eso se validan con TicketPolicy y no con middleware de permisos.
 */
class TicketController extends Controller
{
    public function __construct(
        protected TicketService $service,
    ) {}

    // =========================================================
    //  LECTURA
    // =========================================================

    public function index(Request $request): Response
    {
        Gate::authorize('viewAny', Ticket::class);

        return Inertia::render('soporte/tickets/Index', $this->service->listar($request, $request->user()));
    }

    public function create(Request $request): Response
    {
        Gate::authorize('create', Ticket::class);

        return Inertia::render('soporte/tickets/Create', $this->service->opcionesFormulario($request->user()));
    }

    public function show(Request $request, Ticket $ticket): Response
    {
        Gate::authorize('view', $ticket);

        return Inertia::render('soporte/tickets/Show', $this->service->detalle($ticket, $request->user()));
    }

    /**
     * Buscador de equipos para vincular al ticket desde la gestión (solo TI).
     */
    public function buscarEquipos(Request $request): JsonResponse
    {
        abort_unless($request->user()->can('soporte.tickets.ver-todos'), 403);

        return response()->json($this->service->buscarEquipos((string) $request->input('q', '')));
    }

    /**
     * Los adjuntos viven en el disco privado: se sirven solo a quien puede ver el ticket, y los
     * de una nota interna solo a TI.
     */
    public function descargarAdjunto(Request $request, Ticket $ticket, TicketAdjunto $adjunto): StreamedResponse
    {
        abort_unless($adjunto->ticket_id === $ticket->id, 404);
        Gate::authorize('view', $ticket);

        if ($adjunto->comentario?->es_interno) {
            Gate::authorize('verNotasInternas', $ticket);
        }

        abort_unless(Storage::disk(TicketAdjunto::DISCO)->exists($adjunto->ruta), 404);

        // Imágenes y PDF se muestran (visor del ticket); ?descargar=1 fuerza la descarga
        $seMuestra = str_starts_with((string) $adjunto->mime, 'image/') || $adjunto->mime === 'application/pdf';
        $disposicion = $seMuestra && ! $request->boolean('descargar') ? 'inline' : 'attachment';

        return Storage::disk(TicketAdjunto::DISCO)->response($adjunto->ruta, $adjunto->nombre_original, [
            'Content-Type' => $adjunto->mime ?? 'application/octet-stream',
            'X-Content-Type-Options' => 'nosniff',
        ], $disposicion);
    }

    // =========================================================
    //  ESCRITURA
    // =========================================================

    public function store(StoreTicketRequest $request): RedirectResponse
    {
        Gate::authorize('create', Ticket::class);

        $ticket = $this->service->crear(
            $request->safe()->except('adjuntos'),
            $request->user(),
            $request->file('adjuntos', []),
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => "Ticket {$ticket->codigo} registrado. TI ya lo tiene en su bandeja."]);

        return to_route('soporte.tickets.show', $ticket);
    }

    public function update(GestionarTicketRequest $request, Ticket $ticket): RedirectResponse
    {
        Gate::authorize('gestionar', $ticket);

        $this->service->gestionar($ticket, $request->validated(), $request->user());

        return $this->toast('Ticket actualizado.');
    }

    public function asignar(AsignarTicketRequest $request, Ticket $ticket): RedirectResponse
    {
        Gate::authorize('asignar', $ticket);

        $tecnicoId = $request->validated('asignado_id');
        $this->service->asignarA($ticket, $tecnicoId ? (int) $tecnicoId : null, $request->user());

        return $this->toast($ticket->asignado ? "{$ticket->codigo} asignado a {$ticket->asignado->name}." : "Se quitó el responsable de {$ticket->codigo}.");
    }

    public function tomar(Request $request, Ticket $ticket): RedirectResponse
    {
        Gate::authorize('tomar', $ticket);

        $this->service->tomar($ticket, $request->user());

        return $this->toast("Tomaste el ticket {$ticket->codigo}.");
    }

    public function comentar(StoreTicketComentarioRequest $request, Ticket $ticket): RedirectResponse
    {
        Gate::authorize('comentar', $ticket);

        $esInterno = $request->boolean('es_interno');
        if ($esInterno) {
            Gate::authorize('gestionar', $ticket);
        }

        $this->service->comentar($ticket, $request->user(), $request->input('cuerpo'), $esInterno, $request->file('adjuntos', []));

        return $this->toast($esInterno ? 'Nota interna agregada.' : 'Comentario enviado.');
    }

    public function confirmar(Request $request, Ticket $ticket): RedirectResponse
    {
        Gate::authorize('confirmar', $ticket);

        $this->service->confirmar($ticket, $request->user());

        return $this->toast('Gracias por confirmar. El ticket queda cerrado.');
    }

    public function reabrir(ReabrirTicketRequest $request, Ticket $ticket): RedirectResponse
    {
        Gate::authorize('reabrir', $ticket);

        $this->service->reabrir($ticket, $request->user(), $request->validated('motivo'));

        return $this->toast('Tu ticket fue reabierto. Un técnico lo revisará nuevamente.');
    }

    private function toast(string $mensaje): RedirectResponse
    {
        Inertia::flash('toast', ['type' => 'success', 'message' => $mensaje]);

        return back();
    }
}
