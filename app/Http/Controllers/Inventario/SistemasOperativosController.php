<?php

namespace App\Http\Controllers\Inventario;

use App\Http\Controllers\Controller;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\SistemaOperativo;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class SistemasOperativosController extends Controller implements HasMiddleware
{
    public static function middleware(): array
    {
        return [
            new Middleware('permission:inventario.sistemas-operativos.ver', only: ['index']),
            new Middleware('permission:inventario.sistemas-operativos.ver-detalle', only: ['show']),
            new Middleware('permission:inventario.sistemas-operativos.crear', only: ['create', 'store']),
            new Middleware('permission:inventario.sistemas-operativos.editar', only: ['edit', 'update']),
            new Middleware('permission:inventario.sistemas-operativos.eliminar', only: ['destroy']),
            new Middleware('permission:inventario.sistemas-operativos.ver-papelera', only: ['trashed']),
            new Middleware('permission:inventario.sistemas-operativos.restaurar', only: ['restore']),
            new Middleware('permission:inventario.sistemas-operativos.eliminar-definitivo', only: ['forceDelete']),
            new Middleware('permission:inventario.sistemas-operativos.cambiar-estado', only: ['toggleStatus']),
        ];
    }

     public function index(Request $request)
    {
        $query = SistemaOperativo::with('creador:id,name','actualizador:id,name');
        
        // Búsqueda
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('nombre', 'LIKE', "%{$search}%")
                ->orWhere('version', 'LIKE', "%{$search}%");
            });
        }
        
        // Obtener la página actual
        $perPage = 10;
        $currentPage = $request->page ?? 1;
        
        $sistemasOperativos = $query->paginate($perPage, ['*'], 'page', $currentPage);
        $countDeleted = SistemaOperativo::onlyTrashed()->count();
        //return response()->json($sistemasOperativos);
        return Inertia::render('inventario/sistemas-operativos/Index', [
            'sistemasOperativos' => $sistemasOperativos,
            'countDeleted' => $countDeleted,
            'search' => $request->search, 
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'version' => ['required','string','max:100',Rule::unique('sistemas_operativos', 'version')->where(fn ($query) => $query->where('nombre', $request->nombre))],
            'descripcion' => 'nullable|string',
        ]);
        $validated['nombre_mostrar'] = $validated['nombre'] . ' ' . $validated['version'];
        $validated['creado_por'] = auth()->id();

        SistemaOperativo::create($validated);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Sistema operativo creado exitosamente.',
        ]);
        return back();
    }

    public function edit($id)
    {
        $sistemaOperativo = SistemaOperativo::findOrFail($id);
        return Inertia::render('inventario/sistemas-operativos/edit', [
            'sistemaOperativo' => $sistemaOperativo,
        ]);
    }

    public function update(Request $request, $id)
    {
        $sistemaOperativo = SistemaOperativo::findOrFail($id);

        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'version' => [
                'required',
                'string',
                'max:100',
                Rule::unique('sistemas_operativos', 'version')
                    ->where(fn ($query) => $query->where('nombre', $request->nombre))
                    ->ignore($id),
            ],
            'descripcion' => 'nullable|string',
            'estado' => 'boolean',
        ]);

        $validated['nombre_mostrar'] = $validated['nombre'] . ' ' . $validated['version'];
        $validated['actualizado_por'] = auth()->id();

        $sistemaOperativo->update($validated);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Sistema operativo actualizado exitosamente.',
        ]);
        return back();
    }

    public function destroy($id)
    {
        $sistemaOperativo = SistemaOperativo::findOrFail($id);
        $sistemaOperativo->eliminado_por = auth()->id();
        $sistemaOperativo->save();
        $sistemaOperativo->delete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Sistema operativo eliminado exitosamente.',
        ]);
        return back();
    }

    public function trashed(Request $request)
    {
        $query = SistemaOperativo::onlyTrashed()->with('eliminador:id,name');
        
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('nombre', 'LIKE', "%{$search}%")
                ->orWhere('version', 'LIKE', "%{$search}%")
                ->orWhere('slug', 'LIKE', "%{$search}%");
            });
        }
        
        $perPage = 10;
        $currentPage = $request->page ?? 1;
        
        $sistemasOperativos = $query->paginate($perPage, ['*'], 'page', $currentPage);
        
        return Inertia::render('inventario/sistemas-operativos/trashed/Index', [
            'sistemasOperativos' => $sistemasOperativos,
            'search' => $request->search,
        ]);
    }

    public function restore($id)
    {
        $sistemaOperativo = SistemaOperativo::onlyTrashed()->findOrFail($id);
        $sistemaOperativo->restore();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Sistema operativo restaurado exitosamente.',
        ]);
        return back();
    }

    public function forceDelete($id)
    {
        $sistemaOperativo = SistemaOperativo::onlyTrashed()->findOrFail($id);
        $sistemaOperativo->forceDelete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Sistema operativo eliminado permanentemente.',
        ]);
        return back();
    }

    public function toggleStatus($id)
    {
        $sistemaOperativo = SistemaOperativo::findOrFail($id);
        $sistemaOperativo->update(['estado' => !$sistemaOperativo->estado]);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Estado del sistema operativo actualizado exitosamente.',
        ]);
        return back();
    }
}