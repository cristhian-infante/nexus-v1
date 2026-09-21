<?php

namespace App\Http\Controllers\Inventario;

use App\Http\Controllers\Controller;
use App\Models\Antivirus;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;


class AntivirusController extends Controller implements HasMiddleware
{
    public static function middleware(): array
    {
        return [
            new Middleware('permission:inventario.antivirus.ver', only: ['index']),
            new Middleware('permission:inventario.antivirus.ver-detalle', only: ['show']),
            new Middleware('permission:inventario.antivirus.crear', only: ['create', 'store']),
            new Middleware('permission:inventario.antivirus.editar', only: ['edit', 'update']),
            new Middleware('permission:inventario.antivirus.eliminar', only: ['destroy']),
            new Middleware('permission:inventario.antivirus.ver-papelera', only: ['trashed']),
            new Middleware('permission:inventario.antivirus.restaurar', only: ['restore']),
            new Middleware('permission:inventario.antivirus.eliminar-definitivo', only: ['forceDelete']),
            new Middleware('permission:inventario.antivirus.cambiar-estado', only: ['toggleStatus']),
        ];
    }

    public function index(Request $request)
    {
        $query = Antivirus::with('creador:id,name', 'actualizador:id,name');
        
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('nombre', 'ILIKE', "%{$search}%");
            });
        }
        
        $perPage = 6;
        $currentPage = $request->page ?? 1;
        
        $antivirus = $query->paginate($perPage, ['*'], 'page', $currentPage);
        //return response()->json($antivirus);
        return Inertia::render('inventario/antivirus/Index', [
            'antivirus' => $antivirus,
            'countDeleted' => Antivirus::onlyTrashed()->count(),
        ]);
    }

     public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:150',
            'version' => 'required|string|max:150',
            'estado' => 'boolean',
        ]);

        $validated['creado_por'] = auth()->id();
        $validated['actualizado_por'] = auth()->id();
        
        Antivirus::create($validated);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Antivirus creado exitosamente.',
        ]);

        return back();
    }

    public function update(Request $request, $id)
    {
        $antivirus = Antivirus::findOrFail($id);

        $validated = $request->validate([
            'nombre' => 'required|string|max:150',
            'version' => 'required|string|max:150',
        ]);

        $validated['actualizado_por'] = auth()->id();

        $antivirus->update($validated);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Antivirus actualizado exitosamente.',
        ]);

        return back();
    }

    public function destroy($id)
    {
        $antivirus = Antivirus::findOrFail($id);
        $antivirus->eliminado_por = auth()->id();
        $antivirus->save();
        $antivirus->delete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Antivirus eliminado exitosamente.',
        ]);

        return back();
    }

    public function trashed(Request $request)
    {
        $query = Antivirus::onlyTrashed()->with('eliminador:id,name');
        
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('nombre', 'ILIKE', "%{$search}%")
                  ->orWhere('version', 'ILIKE', "%{$search}%");
            });
        }
        
        $perPage = 10;
        $currentPage = $request->page ?? 1;
        
        $antivirus = $query->paginate($perPage, ['*'], 'page', $currentPage);
        
        return Inertia::render('inventario/antivirus/trashed/Index', [
            'antivirus' => $antivirus,
            'search' => $request->search,
        ]);
    }

    public function restore($id)
    {
        $antivirus = Antivirus::onlyTrashed()->findOrFail($id);
        $antivirus->restore();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Antivirus restaurado exitosamente.',
        ]);

        return back();
    }

    public function forceDelete($id)
    {
        $antivirus = Antivirus::onlyTrashed()->findOrFail($id);
        $antivirus->forceDelete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Antivirus eliminado permanentemente.',
        ]);

        return back();
    }

    public function toggleStatus($id)
    {
        $antivirus = Antivirus::findOrFail($id);
        $antivirus->estado = !$antivirus->estado;
        $antivirus->actualizado_por = auth()->id();
        $antivirus->save();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Estado del antivirus actualizado.',
        ]);

        return back();
    }
}