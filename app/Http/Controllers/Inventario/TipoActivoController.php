<?php

namespace App\Http\Controllers\Inventario;

use App\Http\Controllers\Controller;
use App\Models\TipoActivo;
use Inertia\Inertia;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class TipoActivoController extends Controller implements HasMiddleware
{
    public static function middleware(): array
    {
        return [
            new Middleware('permission:inventario.tipo-activos.ver', only: ['index']),
            new Middleware('permission:inventario.tipo-activos.ver-detalle', only: ['show']),
            new Middleware('permission:inventario.tipo-activos.crear', only: ['create', 'store']),
            new Middleware('permission:inventario.tipo-activos.editar', only: ['edit', 'update']),
            new Middleware('permission:inventario.tipo-activos.eliminar', only: ['destroy']),
            new Middleware('permission:inventario.tipo-activos.ver-papelera', only: ['trashed']),
            new Middleware('permission:inventario.tipo-activos.restaurar', only: ['restore']),
            new Middleware('permission:inventario.tipo-activos.eliminar-definitivo', only: ['forceDelete']),
            new Middleware('permission:inventario.tipo-activos.cambiar-estado', only: ['toggleStatus']),
        ];
    }

    public function index(Request $request)
    {
        $query = TipoActivo::with('creador:id,name','actualizador:id,name');
        
        // Búsqueda
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->whereRaw('LOWER(nombre) LIKE ?', "%" . strtolower($search) . "%")
                ->orWhereRaw('LOWER(abreviatura) LIKE ?', "%" . strtolower($search) . "%");
            });
        }
        
        // Obtener la página actual
        $perPage = 10;
        $currentPage = $request->page ?? 1;
        
        $tipoActivos = $query->paginate($perPage, ['*'], 'page', $currentPage);
        $countDeleted = TipoActivo::onlyTrashed()->count();
        //return response()->json($tipoActivos);
        return Inertia::render('inventario/tipo-activos/index', [
            'tipoActivos' => $tipoActivos,
            'countDeleted' => $countDeleted,
            'search' => $request->search, // Pasar el término de búsqueda
        ]);
    }


    public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:100|unique:tipo_activos',
            'abreviatura' => 'required|string|max:10|unique:tipo_activos',
            'descripcion' => 'nullable|string',
            'estado' => 'boolean',
        ]);

        $validated['creado_por'] = auth()->id();
        $validated['actualizado_por'] = auth()->id();
        
        TipoActivo::create($validated);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Tipo de activo creado exitosamente.',
        ]);

        return back();
    }

    public function edit($id)
    {
        $tipoActivo = TipoActivo::findOrFail($id);
        
        return Inertia::render('inventario/tipo-activos/edit', [
            'tipoActivo' => $tipoActivo,
        ]);
    }

    public function update(Request $request, $id)
    {
        $tipoActivo = TipoActivo::findOrFail($id);

        $validated = $request->validate([
            'nombre' => 'required|string|max:100|unique:tipo_activos,nombre,' . $id,
            'abreviatura' => 'required|string|max:10|unique:tipo_activos,abreviatura,' . $id,
            'descripcion' => 'nullable|string',
            'estado' => 'boolean',
        ]);

        $validated['actualizado_por'] = auth()->id();

        $tipoActivo->update($validated);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Tipo de activo actualizado exitosamente.',
        ]);

        return back();
    }

    public function destroy($id)
    {
        $tipoActivo = TipoActivo::findOrFail($id);
        $tipoActivo->eliminado_por = auth()->id();
        $tipoActivo->save();
        $tipoActivo->delete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Tipo de activo eliminado exitosamente.',
        ]);

        return back();
    }

    public function trashed(Request $request)
    {
        $query = TipoActivo::onlyTrashed()->with('eliminador:id,name');
        
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('nombre', 'LIKE', "%{$search}%")
                ->orWhere('abreviatura', 'LIKE', "%{$search}%");
            });
        }
        
        $perPage = 10;
        $currentPage = $request->page ?? 1;
        
        $tipoActivos = $query->paginate($perPage, ['*'], 'page', $currentPage);
        
        return Inertia::render('inventario/tipo-activos/trashed/index', [
            'tipoActivos' => $tipoActivos,
            'search' => $request->search,
        ]);
    }

    public function restore($id)
    {
        $tipoActivo = TipoActivo::onlyTrashed()->findOrFail($id);
        $tipoActivo->restore();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Tipo de activo restaurado exitosamente.',
        ]);

        return back();
    }

    public function forceDelete($id)
    {
        $tipoActivo = TipoActivo::onlyTrashed()->findOrFail($id);
        $tipoActivo->forceDelete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Tipo de activo eliminado permanentemente.',
        ]);

        return back();
    }

    public function toggleStatus($id)
    {
        $tipoActivo = TipoActivo::findOrFail($id);
        $tipoActivo->update(['estado' => !$tipoActivo->estado]);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Estado del tipo de activo actualizado exitosamente.',
        ]);

        return back();
    }
}