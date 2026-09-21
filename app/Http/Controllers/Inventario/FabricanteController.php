<?php

namespace App\Http\Controllers\Inventario;

use App\Models\Fabricante;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use App\Models\TipoActivo;
use Inertia\Response;

class FabricanteController extends Controller implements HasMiddleware
{
    public static function middleware(): array
    {
        return [
            new Middleware('permission:inventario.fabricantes.ver', only: ['index']),
            new Middleware('permission:inventario.fabricantes.ver-detalle', only: ['show']),
            new Middleware('permission:inventario.fabricantes.crear', only: ['create', 'store']),
            new Middleware('permission:inventario.fabricantes.editar', only: ['edit', 'update']),
            new Middleware('permission:inventario.fabricantes.eliminar', only: ['destroy']),
            new Middleware('permission:inventario.fabricantes.ver-papelera', only: ['trashed']),
            new Middleware('permission:inventario.fabricantes.restaurar', only: ['restore']),
            new Middleware('permission:inventario.fabricantes.eliminar-definitivo', only: ['forceDelete']),
            new Middleware('permission:inventario.fabricantes.cambiar-estado', only: ['toggleStatus']),
        ];
    }

    
    public function index(Request $request): Response
    {
        $fabricantes = Fabricante::query()
            ->with('tipoActivos:id,nombre', 'creador:id,name', 'actualizador:id,name')
            ->when($request->filled('search'), fn ($q) => $q->where('nombre', 'ILIKE', "%{$request->search}%"))
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('inventario/fabricantes/index', [
            'fabricantes'  => $fabricantes,
            'countDeleted' => Fabricante::onlyTrashed()->count(),
            'tipoActivos'  => TipoActivo::select('id', 'nombre')->where('estado', true)->get(),
            'search'       => $request->search,
        ]);
    }
 
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:100|unique:fabricantes',
            'estado' => 'boolean',
            'tipo_activos' => 'nullable|array',
            'tipo_activos.*' => 'exists:tipo_activos,id',
        ]);

        $validated['slug'] = Str::slug($validated['nombre']);
        $validated['creado_por'] = auth()->id();
        $validated['actualizado_por'] = auth()->id();
        
        $fabricante = Fabricante::create($validated);
        
        if (isset($validated['tipo_activos'])) {
            $fabricante->tipoActivos()->sync($validated['tipo_activos']);
        }

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Fabricante creado exitosamente.',
        ]);

        return back();
    }

    public function update(Request $request, $id)
    {
        $fabricante = Fabricante::findOrFail($id);

        $validated = $request->validate([
            'nombre' => 'required|string|max:100|unique:fabricantes,nombre,' . $id,
            'estado' => 'boolean',
            'tipo_activos' => 'nullable|array',
            'tipo_activos.*' => 'exists:tipo_activos,id',
        ]);

        $validated['actualizado_por'] = auth()->id();

        $fabricante->update($validated);

        // Sincronizar tipos de activos
        $fabricante->tipoActivos()->sync($validated['tipo_activos'] ?? []);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Fabricante actualizado exitosamente.',
        ]);

        return back();
    }

    public function destroy($id)
    {
        $fabricante = Fabricante::findOrFail($id);
        $fabricante->eliminado_por = auth()->id();
        $fabricante->save();
        $fabricante->delete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Fabricante eliminado exitosamente.',
        ]);

        return back();
    }

    public function trashed(Request $request)
    {
        $query = Fabricante::onlyTrashed()->with('eliminador:id,name');
        
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('nombre', 'LIKE', "%{$search}%");
            });
        }
        
        $perPage = 10;
        $currentPage = $request->page ?? 1;
        
        $fabricantes = $query->paginate($perPage, ['*'], 'page', $currentPage);
        
        return Inertia::render('inventario/fabricantes/trashed', [
            'fabricantes' => $fabricantes,
            'search' => $request->search,
        ]);
    }

    public function restore($id)
    {
        $fabricante = Fabricante::onlyTrashed()->findOrFail($id);
        $fabricante->restore();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Fabricante restaurado exitosamente.',
        ]);

        return back();
    }

    public function forceDelete($id)
    {
        $fabricante = Fabricante::onlyTrashed()->findOrFail($id);
        $fabricante->forceDelete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Fabricante eliminado permanentemente.',
        ]);

        return back();
    }

    public function toggleStatus($id)
    {
        $fabricante = Fabricante::findOrFail($id);
        $fabricante->estado = !$fabricante->estado;
        $fabricante->actualizado_por = auth()->id();
        
        $fabricante->save();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Estado del fabricante actualizado.',
        ]);

        return back();
    }
}