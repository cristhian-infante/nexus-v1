<?php

namespace App\Http\Controllers\Tickets;

use App\Enums\GrupoTicket;
use App\Http\Controllers\Controller;
use App\Services\Reportes\ReporteSoporte;
use App\Services\Reportes\ReporteSoporteExcel;
use Carbon\CarbonImmutable;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * Reportes de la mesa de ayuda: indicadores del período y exportación a Excel.
 */
class ReporteController extends Controller implements HasMiddleware
{
    /** Período por defecto: los últimos 30 días. */
    private const DIAS_POR_DEFECTO = 30;

    /** Tope del período, para que un rango enorme no tumbe el servidor. */
    private const DIAS_MAXIMOS = 366;

    public function __construct(
        protected ReporteSoporte $reporte,
    ) {}

    public static function middleware(): array
    {
        return [new Middleware('permission:soporte.reportes.ver')];
    }

    public function index(Request $request): Response
    {
        [$desde, $hasta, $grupo] = $this->filtros($request);

        return Inertia::render('soporte/reportes/Index', [
            ...$this->reporte->generar($desde, $hasta, $grupo),
            'filtros' => ['desde' => $desde->toDateString(), 'hasta' => $hasta->toDateString(), 'grupo' => $grupo?->value],
            'grupos' => GrupoTicket::opciones(),
        ]);
    }

    public function exportar(Request $request, ReporteSoporteExcel $excel): StreamedResponse
    {
        [$desde, $hasta, $grupo] = $this->filtros($request);

        return $excel->descargar($desde, $hasta, $grupo);
    }

    /**
     * @return array{0: CarbonImmutable, 1: CarbonImmutable, 2: GrupoTicket|null}
     */
    private function filtros(Request $request): array
    {
        $datos = $request->validate([
            'desde' => ['nullable', 'date'],
            'hasta' => ['nullable', 'date', 'after_or_equal:desde'],
            'grupo' => ['nullable', Rule::enum(GrupoTicket::class)],
        ]);

        $hasta = isset($datos['hasta']) ? CarbonImmutable::parse($datos['hasta']) : CarbonImmutable::today();
        $desde = isset($datos['desde']) ? CarbonImmutable::parse($datos['desde']) : $hasta->subDays(self::DIAS_POR_DEFECTO - 1);
        if ($desde->diffInDays($hasta) > self::DIAS_MAXIMOS) {
            $desde = $hasta->subDays(self::DIAS_MAXIMOS);
        }

        return [$desde, $hasta, isset($datos['grupo']) ? GrupoTicket::from($datos['grupo']) : null];
    }
}
