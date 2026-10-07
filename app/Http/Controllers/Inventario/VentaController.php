<?php

namespace App\Http\Controllers\Inventario;

use App\Http\Controllers\Controller;
use App\Http\Requests\Inventario\Ventas\VenderEquipoRequest;
use App\Models\Acta;
use App\Models\Equipo;
use App\Services\Inventario\Ventas\VentaService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;

/**
 * Venta de equipos a colaboradores (formato OSFC-TI-FT-06).
 */
class VentaController extends Controller implements HasMiddleware
{
    public function __construct(private VentaService $ventas) {}

    public static function middleware(): array
    {
        return [new Middleware('permission:inventario.equipos.vender')];
    }

    /** Registra la venta: el equipo queda reservado y se abre el acta para que el comprador la firme. */
    public function store(VenderEquipoRequest $request, Equipo $equipo): RedirectResponse
    {
        $acta = $this->ventas->vender($equipo, $request->validated());

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => "Venta registrada: {$equipo->etiqueta} queda reservado hasta que el comprador firme el acta {$acta->codigo_documento}.",
        ]);

        return redirect()->route('inventario.actas.show', $acta);
    }

    /** Anula una venta que aún no se firma: el equipo vuelve a estar disponible. */
    public function anular(Request $request, Acta $acta): RedirectResponse
    {
        $datos = $request->validate(['motivo' => ['required', 'string', 'max:500']], ['motivo.required' => 'Indica por qué se anula la venta.']);

        $this->ventas->anular($acta, $datos['motivo']);

        Inertia::flash('toast', ['type' => 'success', 'message' => "Venta {$acta->codigo_documento} anulada: el equipo vuelve a estar disponible."]);

        return back();
    }
}
