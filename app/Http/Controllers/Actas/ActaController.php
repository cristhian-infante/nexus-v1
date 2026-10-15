<?php

namespace App\Http\Controllers\Actas;

use App\Http\Controllers\Controller;
use App\Models\Acta;
use App\Models\Equipo;
use App\Services\Actas\ActaService;
use App\Services\Actas\HashService;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ActaController extends Controller implements HasMiddleware
{
    public function __construct(
        protected ActaService $actaService,
        protected HashService $hashService,
    ) {}

    /**
     * Middlewares por método (mismo patrón que tus otros controladores).
     */
    public static function middleware(): array
    {
        return [
            // Bandeja del usuario: cualquier autenticado puede ver SUS actas
            // (no requiere permiso especial, la query filtra por persona_id)

            // Panel admin
            new Middleware('permission:inventario.actas.ver-todas', only: ['adminIndex']),
            new Middleware('permission:inventario.actas.regenerar', only: ['regenerar']),
            new Middleware('permission:inventario.actas.descargar-pdf', only: ['descargarPdf']),
        ];
    }

    /**
     * Bandeja de aprobaciones del usuario autenticado.
     */
    public function index(Request $request): Response
    {
        $personaId = $request->user()->persona_id;
        $estado = $request->input('estado', 'PENDIENTE');

        $actas = Acta::query()
            ->whereHas('asignacion', fn ($q) => $q->where('persona_id', $personaId))
            ->when($estado, fn ($q) => $q->where('estado_aprobacion', $estado))
            ->with([
                'asignacion.equipo.fabricante:id,nombre',
                'asignacion.equipo.modelo:id,nombre',
                'asignacion.equipo.tipoActivo:id,nombre',
                'asignacion.persona:id,nombres,apellidos',
                'firmas:id,acta_id,tipo_firma,firmado_en',
            ])
            ->orderByDesc('created_at')
            ->paginate(15)
            ->withQueryString();

        $conteos = [
            'pendientes' => Acta::whereHas('asignacion', fn ($q) => $q->where('persona_id', $personaId))
                ->pendientes()->count(),
            'aprobadas' => Acta::whereHas('asignacion', fn ($q) => $q->where('persona_id', $personaId))
                ->aprobadas()->count(),
            'rechazadas' => Acta::whereHas('asignacion', fn ($q) => $q->where('persona_id', $personaId))
                ->rechazadas()->count(),
        ];

        return Inertia::render('inventario/actas/index', [
            'actas' => $actas,
            'conteos' => $conteos,
            'estado' => $estado,
        ]);
    }

    /**
     * Panel admin: lista TODAS las actas.
     */
    public function adminIndex(Request $request): Response
    {
        $filtros = $request->only(['tipo_documento', 'estado_aprobacion', 'buscar']);

        $actas = Acta::query()
            ->when($filtros['tipo_documento'] ?? null, fn ($q, $t) => $q->where('tipo_documento', $t))
            ->when($filtros['estado_aprobacion'] ?? null, fn ($q, $e) => $q->where('estado_aprobacion', $e))
            ->when($filtros['buscar'] ?? null, function ($q, $buscar) {
                $q->where(function ($sub) use ($buscar) {
                    $sub->where('codigo_documento', 'LIKE', "%{$buscar}%")
                        ->orWhereHas('asignacion.equipo', fn ($e) => $e->where('etiqueta', 'LIKE', "%{$buscar}%"))
                        ->orWhereHas('asignacion.persona', fn ($p) => $p
                            ->where('nombres', 'LIKE', "%{$buscar}%")
                            ->orWhere('apellidos', 'LIKE', "%{$buscar}%"));
                });
            })
            ->with([
                'asignacion.equipo:id,etiqueta,tipo_activo_id,fabricante_id,modelo_id',
                'asignacion.equipo.tipoActivo:id,nombre',
                'asignacion.equipo.fabricante:id,nombre',
                'asignacion.equipo.modelo:id,nombre',
                'asignacion.persona:id,nombres,apellidos',
                'aprobadoPor:id,name',
                'rechazadoPor:id,name',
            ])
            ->orderByDesc('created_at')
            ->paginate(20)
            ->withQueryString();

        $stats = [
            'pendientes' => Acta::pendientes()->count(),
            'aprobadas' => Acta::aprobadas()->count(),
            'rechazadas' => Acta::rechazadas()->count(),
            'total' => Acta::count(),
        ];

        return Inertia::render('inventario/actas/admin/index', [
            'actas' => $actas,
            'filtros' => $filtros,
            'stats' => $stats,
        ]);
    }

    /**
     * Detalle del acta. Aquí el usuario revisa y aprueba/rechaza.
     */
    public function show(Request $request, Acta $acta): Response|JsonResponse
    {
        $this->authorize('view', $acta);

        $acta->load([
            'asignacion.equipo.tipoActivo:id,nombre',
            'asignacion.equipo.fabricante:id,nombre',
            'asignacion.equipo.modelo:id,nombre',
            'asignacion.equipo.software',
            'asignacion.persona.empresa:id,razon_social,abreviatura',
            'asignacion.persona.sede:id,nombre',
            'asignacion.persona.cargo:id,nombre',
            'asignacion.entregadoPor:id,name',
            'asignacion.recibidoPor:id,name',
            'firmas.firmante:id,nombres,apellidos',
            'evidencias:id,acta_id,categoria,ruta_archivo,disco',
            'aprobadoPor:id,name',
            'rechazadoPor:id,name',
            'creador:id,name',
            'actaAnterior:id,codigo_documento,version',
            'actasPosteriores:id,codigo_documento,version,acta_anterior_id',
        ]);
        $acta->asignacion?->equipo?->append(Equipo::SOFTWARE_APPENDS);

        // return response()->json($acta);
        return Inertia::render('inventario/actas/show', [
            'acta' => $acta,
        ]);
    }

    /**
     * Aprueba un acta.
     */
    public function aprobar(Request $request, Acta $acta)
    {
        $this->authorize('aprobar', $acta);

        $validated = $request->validate([
            'firma_base64' => ['required', 'string', 'regex:~^data:image/(png|jpeg|jpg);base64,~'],
            'observaciones_usuario' => 'nullable|string|max:1000',
        ], [
            'firma_base64.required' => 'Debes firmar el acta antes de aprobarla.',
            'firma_base64.regex' => 'La firma no tiene un formato válido.',
        ]);

        // Guardar firma
        $rutaFirma = $this->guardarFirma(
            $validated['firma_base64'],
            $acta->codigo_documento
        );

        // Aprobar
        $this->actaService->aprobar(
            $acta,
            $request->user()->persona_id,
            $rutaFirma,
            $validated['observaciones_usuario'] ?? null
        );

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Acta aprobada correctamente.',
        ]);

        return back();
    }

    /**
     * Rechaza un acta.
     */
    public function rechazar(Request $request, Acta $acta)
    {
        $this->authorize('rechazar', $acta);

        $validated = $request->validate([
            'motivo_rechazo' => 'required|string|min:10|max:1000',
        ]);

        $this->actaService->rechazar($acta, $validated['motivo_rechazo']);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Acta rechazada. Se notificará al administrador.',
        ]);

        return back();
    }

    /**
     * Regenera un acta rechazada (crea una nueva versión).
     */
    public function regenerar(Request $request, Acta $acta)
    {
        $this->authorize('regenerar', $acta);

        $validated = $request->validate([
            'observaciones_admin' => 'nullable|string|max:1000',
            'checklist' => 'nullable|array',
            'checklist.*' => 'boolean',
            'motivo_devolucion' => 'nullable|string|max:100',
            'estado_fisico' => 'nullable|in:BUENO,REGULAR,DAÑADO',
            'accesorios' => 'nullable|array',
        ]);

        $nuevaActa = $this->actaService->regenerar($acta, $validated);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => "Acta regenerada como versión {$nuevaActa->version}.",
        ]);

        return redirect()->route('inventario.actas.show', $nuevaActa);
    }

    /**
     * Descarga el PDF del acta.
     */
    public function descargarPdf(Acta $acta)
    {
        $this->authorize('view', $acta);

        $acta->load([
            'asignacion.equipo.tipoActivo',
            'asignacion.equipo.fabricante',
            'asignacion.equipo.modelo',
            'asignacion.equipo.empresa',
            'asignacion.equipo.sede',
            'asignacion.persona.empresa',
            'asignacion.persona.sede',
            'asignacion.persona.cargo',
            'asignacion.entregadoPor',
            'firmas.firmante',
            'evidencias',
            'creador',
        ]);

        $pdf = Pdf::loadView('pdf.acta', [
            'acta' => $acta,
        ]);

        $pdf->setPaper('A4', 'portrait');

        return $pdf->stream("acta-{$acta->codigo_documento}.pdf");
    }

    /**
     * Guarda una firma base64 en disco y retorna la ruta.
     */
    protected function guardarFirma(string $base64, string $codigoActa): string
    {
        $base64 = preg_replace('#^data:image/\w+;base64,#i', '', $base64);
        // Estricto: un base64 inválido da false (sin el modo estricto devolvía basura y se guardaba)
        $imagen = base64_decode((string) $base64, true);

        if ($imagen === false || $imagen === '' || getimagesizefromstring($imagen) === false) {
            abort(422, 'La firma no es una imagen válida.');
        }

        $nombreArchivo = "firmas/{$codigoActa}_".now()->format('YmdHis').'.png';
        Storage::disk('uploads')->put($nombreArchivo, $imagen);

        return $nombreArchivo;
    }
}
