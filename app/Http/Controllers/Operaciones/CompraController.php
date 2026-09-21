<?php

namespace App\Http\Controllers\Operaciones;

use App\Http\Controllers\Controller;
use App\Http\Requests\Compras\StoreCompraRequest;
use App\Http\Requests\Compras\UpdateCompraRequest;
use App\Models\Compra;
use App\Services\Compras\CompraService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\JsonResponse;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class CompraController extends Controller implements HasMiddleware
{
    public function __construct(private CompraService $service) {}

    public static function middleware(): array
    {
        return [
            new Middleware('permission:operaciones.compras.ver', only: ['index']), 
            new Middleware('permission:operaciones.compras.ver-detalles', only: ['show']), 
            new Middleware('permission:operaciones.compras.crear', only: ['create','store']), 
            new Middleware('permission:operaciones.compras.editar', only: ['edit','update']), 
            new Middleware('permission:operaciones.compras.eliminar', only: ['destroy']), 
            new Middleware('permission:operaciones.compras.ver-papelera', only: ['trashed']), 
            new Middleware('permission:operaciones.compras.eliminar-definitivo', only: ['forceDelete']), 
            new Middleware('permission:operaciones.compras.restaurar', only: ['restore']),        
        ];
    }

    public function index(Request $request): Response | JsonResponse
    {
        $compras = Compra::query()
            ->when($request->search, fn ($q) => $q->where(function ($q) use ($request) {
                $q->where('numero_compra', 'ilike', "%{$request->search}%")
                  ->orWhere('proveedor', 'ilike', "%{$request->search}%");
            }))
            ->withCount('items')
            ->with([
                'creadoPor:id,name',
                'eliminadoPor:id,name',
            ])
            ->latest('fecha_compra')
            ->paginate(15)
            ->withQueryString();
        //return response()->json($compras);
        return Inertia::render('operaciones/compras/Index', [
            'compras'      => $compras,
            'countDeleted' => Compra::onlyTrashed()->count(),
            'search'       => $request->search,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render(
            'operaciones/compras/Create',
            $this->service->datosParaFormulario()
        );
    }

    public function store(StoreCompraRequest $request)
    {
        $compra = $this->service->crear(
            $request->validated(),
            $request->file('documento'),
            $request->user()->id,
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Compra registrada.']);
        return to_route('operaciones.compras.show', $compra);
    }

    public function show(Compra $compra): Response
    {
        $compra->load([
            'items.equipo.modelo.fabricante',
            'items.empresa',
            'tipoCambio',
        ]);

        return Inertia::render('operaciones/compras/Show', [
            'compra' => $compra,
        ]);
    }

    public function edit(Compra $compra): Response
    {
        $compra->load(['items.equipo.modelo.fabricante', 'items.empresa']);

        return Inertia::render('operaciones/compras/Edit', [
            'compra' => $compra,
            ...$this->service->datosParaFormulario(),
        ]);
    }

    public function update(UpdateCompraRequest $request, Compra $compra)
    {
        $this->service->actualizar(
            $compra,
            $request->validated(),
            $request->file('documento'),
            $request->user()->id,
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Compra actualizada.']);
        return to_route('operaciones.compras.show', $compra);
    }

    public function destroy(Compra $compra)
    {
        $this->service->eliminar($compra, auth()->id());

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Compra enviada a la papelera.']);
        return back();
    }

    public function trashed(Request $request): Response | JsonResponse
    {
        $compras = Compra::onlyTrashed()
            ->when($request->search, fn ($q) => $q->where(function ($q) use ($request) {
                $q->where('numero_compra', 'ilike', "%{$request->search}%")
                  ->orWhere('proveedor', 'ilike', "%{$request->search}%");
            }))
            ->withCount('items')
            ->with('eliminadoPor:id,name')
            ->latest('fecha_compra')
            ->paginate(15)
            ->withQueryString();

        //return response()->json($compras);

        return Inertia::render('operaciones/compras/Trashed', [
            'compras' => $compras,
            'search'  => $request->search,
        ]);
    }

    public function restore(Compra $compra)
    {
        $this->service->restaurar($compra);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Compra restaurada.']);
        return back();
    }

    public function forceDelete(Compra $compra)
    {
        $this->service->eliminarDefinitivo($compra);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Compra eliminada definitivamente.']);
        return back();
    }
}