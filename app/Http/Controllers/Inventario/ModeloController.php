<?php

namespace App\Http\Controllers\Inventario;

use App\Http\Controllers\Controller;
use App\Models\Modelo;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use App\Models\Fabricante;
use App\Models\TipoActivo;


class ModeloController extends Controller implements HasMiddleware
{
    public static function middleware(): array
    {
        return [
            new Middleware('permission:inventario.modelos.ver', only: ['index']),
            new Middleware('permission:inventario.modelos.ver-detalle', only: ['show']),
            new Middleware('permission:inventario.modelos.crear', only: ['create', 'store']),
            new Middleware('permission:inventario.modelos.editar', only: ['edit', 'update']),
            new Middleware('permission:inventario.modelos.eliminar', only: ['destroy']),
            new Middleware('permission:inventario.modelos.ver-papelera', only: ['trashed']),
            new Middleware('permission:inventario.modelos.restaurar', only: ['restore']),
            new Middleware('permission:inventario.modelos.eliminar-definitivo', only: ['forceDelete']),
            new Middleware('permission:inventario.modelos.cambiar-estado', only: ['toggleStatus']),
        ];
    }

    public function index(Request $request)
    {
        $query = Modelo::with('creador:id,name', 'actualizador:id,name', 'fabricante:id,nombre', 'tipoActivo:id,nombre');
        
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('nombre', 'ILIKE', "%{$search}%")
                ->orWhereHas('fabricante', function($q) use ($search) {
                    $q->where('nombre', 'ILIKE', "%{$search}%");
                })
                ->orWhereHas('tipoActivo', function($q) use ($search) {
                    $q->where('nombre', 'ILIKE', "%{$search}%");
                });
            });
        }
        
        $perPage = 10;
        $currentPage = $request->page ?? 1;
        
        $modelos = $query->paginate($perPage, ['*'], 'page', $currentPage);
        $fabricantes = Fabricante::with('tipoActivos:id,nombre')
            ->select('id', 'nombre')
            ->where('estado', true)
            ->orderBy('nombre')
            ->get();
            
        $tipoActivos = TipoActivo::select('id', 'nombre')
            ->where('estado', true)
            ->orderBy('nombre')
            ->get();
        
        return Inertia::render('inventario/modelos/index', [
            'modelos' => $modelos,
            'fabricantes' => $fabricantes,
            'tipoActivos' => $tipoActivos,
            'countDeleted' => Modelo::onlyTrashed()->count(),
        ]);
    }

     public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:150|unique:modelos,nombre',
            'cpu' => 'required|string|max:255',
            'ram_gb' => 'nullable|integer|min:0|max:255',
            'disco_duro_gb' => 'nullable|integer|min:0|max:16777215',
            'tipo_disco_duro' => 'nullable|string|max:50',
            'ssd_gb' => 'nullable|integer|min:0|max:16777215',
            'gpu' => 'nullable|string|max:255',
            'motherboard' => 'nullable|string|max:255',
            'tipo_activo_id' => 'required|exists:tipo_activos,id',
            'fabricante_id' => 'required|exists:fabricantes,id',
            'estado' => 'boolean',
        ]);

        $validated['creado_por'] = auth()->id();
        $validated['actualizado_por'] = auth()->id();
        
        Modelo::create($validated);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Modelo creado exitosamente.',
        ]);

        return back();
    }

    public function update(Request $request, $id)
    {
        $modelo = Modelo::findOrFail($id);

        $validated = $request->validate([
            'nombre' => 'required|string|max:150',
            'cpu' => 'required|string|max:255',
            'ram_gb' => 'nullable|integer|min:0|max:255',
            'disco_duro_gb' => 'nullable|integer|min:0|max:16777215',
            'tipo_disco_duro' => 'nullable|string|max:50',
            'ssd_gb' => 'nullable|integer|min:0|max:16777215',
            'gpu' => 'nullable|string|max:255',
            'motherboard' => 'nullable|string|max:255',
            'tipo_activo_id' => 'required|exists:tipo_activos,id',
            'fabricante_id' => 'required|exists:fabricantes,id',
            'estado' => 'boolean',
        ]);

        $validated['actualizado_por'] = auth()->id();

        $modelo->update($validated);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Modelo actualizado exitosamente.',
        ]);

        return back();
    }

    public function destroy($id)
    {
        $modelo = Modelo::findOrFail($id);
        $modelo->eliminado_por = auth()->id();
        $modelo->save();
        $modelo->delete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Modelo eliminado exitosamente.',
        ]);

        return back();
    }

    public function trashed(Request $request)
    {
        $query = Modelo::onlyTrashed()->with('eliminador:id,name', 'fabricante:id,nombre', 'tipoActivo:id,nombre');
        
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('nombre', 'ILIKE', "%{$search}%")
                  ->orWhereHas('fabricante', function($q) use ($search) {
                      $q->where('nombre', 'ILIKE', "%{$search}%");
                  })
                  ->orWhereHas('tipoActivo', function($q) use ($search) {
                      $q->where('nombre', 'ILIKE', "%{$search}%");
                  });
            });
        }
        
        $perPage = 10;
        $currentPage = $request->page ?? 1;
        
        $modelos = $query->paginate($perPage, ['*'], 'page', $currentPage);
        
        return Inertia::render('inventario/modelos/trashed/index', [
            'modelos' => $modelos,
            'search' => $request->search,
        ]);
    }

    public function restore($id)
    {
        $modelo = Modelo::onlyTrashed()->findOrFail($id);
        $modelo->restore();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Modelo restaurado exitosamente.',
        ]);

        return back();
    }

    public function forceDelete($id)
    {
        $modelo = Modelo::onlyTrashed()->findOrFail($id);
        $modelo->forceDelete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Modelo eliminado permanentemente.',
        ]);

        return back();
    }

    public function toggleStatus($id)
    {
        $modelo = Modelo::findOrFail($id);
        $modelo->estado = !$modelo->estado;
        $modelo->actualizado_por = auth()->id();
        $modelo->save();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Estado del modelo actualizado.',
        ]);

        return back();
    }
}