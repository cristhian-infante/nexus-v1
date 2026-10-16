<?php

namespace App\Http\Controllers\Inventario;

use App\Http\Controllers\Controller;
use App\Http\Requests\Inventario\Equipo\StoreChecklistSeguridadRequest;
use App\Http\Requests\Inventario\Equipo\StoreEquipoRequest;
use App\Http\Requests\Inventario\Equipo\ToggleStatusEquipoRequest;
use App\Http\Requests\Inventario\Equipo\UpdateChecklistSeguridadRequest;
use App\Http\Requests\Inventario\Equipo\UpdateEquipoRequest;
use App\Models\Equipo;
use App\Services\Inventario\Equipos\EquipoService;
use App\Services\Inventario\Equipos\EquiposExcel;
use App\Services\Inventario\Equipos\RevisionMacService;
use App\Services\Software\AsignacionLicencias;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\StreamedResponse;

class EquipoController extends Controller implements HasMiddleware
{
    public function __construct(private EquipoService $equipoService) {}

    public static function middleware(): array
    {
        return [
            new Middleware('permission:inventario.equipos.ver', only: ['index', 'exportar']),
            new Middleware('permission:inventario.equipos.ver-detalle', only: ['show', 'etiquetas']),
            new Middleware('permission:inventario.equipos.crear', only: ['create', 'store']),
            new Middleware('permission:inventario.equipos.editar', only: ['edit', 'update', 'StoreChecklistSeguridad', 'updateChecklistSeguridad']),
            new Middleware('permission:inventario.equipos.eliminar', only: ['destroy']),
            new Middleware('permission:inventario.equipos.ver-papelera', only: ['trashed']),
            new Middleware('permission:inventario.equipos.restaurar', only: ['restore']),
            new Middleware('permission:inventario.equipos.eliminar-definitivo', only: ['forceDelete']),
            new Middleware('permission:inventario.equipos.cambiar-estado', only: ['toggleStatus']),
        ];
    }

    public function index(Request $request)
    {
        [$query, $filters] = $this->equipoService->buildIndexQuery($request);
        $aux = $this->equipoService->getIndexAuxData($request);

        $perPage = 10;
        $currentPage = $request->page ?? 1;
        $equipos = $query->paginate($perPage, ['*'], 'page', $currentPage);

        return Inertia::render('inventario/equipos/index', [
            'equipos' => $equipos,
            'search' => $request->input('search', ''),
            'filters' => $filters,
            'fabricantes' => $aux['fabricantes'],
            'tipoActivos' => $aux['tipoActivos'],
            'modelos' => $aux['modelos'],
            'empresas' => $aux['empresas'],
            'sedes' => $aux['sedes'],
            'countDeleted' => Equipo::onlyTrashed()->count(),
            'equiposMacPorCorregir' => fn () => $request->user()->can('inventario.equipos.editar')
                ? app(RevisionMacService::class)->contarEquiposConProblemas()
                : 0,
        ]);
    }

    /**
     * Excel con los equipos del listado, con la búsqueda y los filtros que estén aplicados.
     */
    public function exportar(Request $request, EquiposExcel $excel): StreamedResponse
    {
        return $excel->descargar($request);
    }

    /**
     * Datos para el modal de impresión de etiquetas (una o varias). Ver EquipoService::datosEtiquetas.
     */
    public function etiquetas(Request $request)
    {
        return response()->json($this->equipoService->datosEtiquetas($request));
    }

    public function create()
    {
        return Inertia::render('inventario/equipos/create/index', $this->equipoService->getFormData());
    }

    public function store(StoreEquipoRequest $request)
    {
        try {
            $equipo = $this->equipoService->store($request);

            return redirect()
                ->route('inventario.equipos.show', $equipo->etiqueta)
                ->with([
                    'toast' => [
                        'type' => 'success',
                        'message' => 'Equipo creado exitosamente.',
                    ],
                    'equipo' => $equipo,
                    'equipo_id' => $equipo->id,
                ]);
        } catch (\Exception $e) {
            \Log::error('Error al crear equipo: '.$e->getMessage());

            return redirect()->back()
                ->withErrors(['error' => 'Ocurrió un error al crear el equipo: '.$e->getMessage()])
                ->withInput();
        }
    }

    public function edit(Equipo $equipo)
    {
        $data = $this->equipoService->getFormData();
        $data['equipo'] = $equipo->load([
            'tipoActivo',
            'fabricante',
            'modelo',
            'empresa',
            'sede',
            'software',
            'evidencias.asignacion.persona',
            'asignaciones.persona',
            'asignaciones.evidencias',
        ])->append(Equipo::SOFTWARE_APPENDS);

        return Inertia::render('inventario/equipos/edit/index', $data);
    }

    public function update(UpdateEquipoRequest $request, $id)
    {
        try {
            $equipo = $this->equipoService->update((int) $id, $request);

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => 'Equipo actualizado exitosamente.',
            ]);

            return redirect()->route('inventario.equipos.show', $equipo->etiqueta);
        } catch (ModelNotFoundException $e) {
            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'El equipo no existe.',
            ]);

            return redirect()->route('inventario.equipos.index');
        } catch (\Exception $e) {
            \Log::error('Error al actualizar equipo: '.$e->getMessage());

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Ocurrió un error al actualizar el equipo: '.$e->getMessage(),
            ]);

            return redirect()->back()->withInput();
        }
    }

    public function show($equipo)
    {
        $equipo = Equipo::where('etiqueta', $equipo)->firstOrFail();

        $equipo->load([
            'creador:id,name',
            'actualizador:id,name',
            'fabricante:id,nombre',
            'tipoActivo:id,nombre',
            'modelo:id,nombre,cpu,ram_gb,tipo_disco_duro,disco_duro_gb,ssd_gb,gpu,motherboard',
            'software',
            'empresa:id,razon_social',
            'sede:id,nombre',
            'asignaciones.persona',
            'asignaciones.evidencias',
            'evidencias.asignacion.persona',
            'asignacionActual.persona',
            'checklist_seguridad.verificador:id,name',
            // La vista muestra solo el más reciente de cada uno
            'mantenimientos' => fn ($q) => $q->latest('fecha_mantenimiento'),
            'item_compra' => fn ($q) => $q->latest('id'),
            'item_compra.compra',
            'estadoHistorial.usuario:id,name',
        ]);
        $equipo->append(Equipo::SOFTWARE_APPENDS);

        return Inertia::render('inventario/equipos/show/index', [
            'equipo' => $equipo,
            'licencias' => app(AsignacionLicencias::class)->licenciasDelEquipo($equipo),
        ]);
    }

    public function destroy(Equipo $equipo)
    {
        $equipo->eliminado_por = auth()->id();
        $equipo->save();
        $equipo->delete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Equipo eliminado exitosamente.',
        ]);

        return redirect()->route('inventario.equipos.index');
    }

    public function trashed(Request $request)
    {
        $query = Equipo::onlyTrashed()
            ->with('eliminador:id,name', 'fabricante:id,nombre', 'tipoActivo:id,nombre', 'modelo:id,nombre');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('etiqueta', 'ILIKE', "%{$search}%")
                    ->orWhere('numero_serie', 'ILIKE', "%{$search}%")
                    ->orWhereHas('fabricante', fn ($q) => $q->where('nombre', 'ILIKE', "%{$search}%"))
                    ->orWhereHas('tipoActivo', fn ($q) => $q->where('nombre', 'ILIKE', "%{$search}%"));
            });
        }

        $perPage = 10;
        $currentPage = $request->page ?? 1;

        $equipos = $query->paginate($perPage, ['*'], 'page', $currentPage);

        return Inertia::render('inventario/equipos/trashed', [
            'equipos' => $equipos,
            'search' => $request->search,
        ]);
    }

    public function restore(Equipo $equipo)
    {
        $equipo->restore();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Equipo restaurado exitosamente.',
        ]);

        return back();
    }

    public function forceDelete(Equipo $equipo)
    {
        $equipo->forceDelete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Equipo eliminado permanentemente.',
        ]);

        return back();
    }

    public function toggleStatus(ToggleStatusEquipoRequest $request, Equipo $equipo)
    {
        $validated = $request->validated();

        if ($equipo->estado === $validated['estado']) {
            return back()->with('info', 'El equipo ya está en ese estado.');
        }

        $this->equipoService->toggleStatus($equipo, $validated, $request->user()->id);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Estado del equipo actualizado.',
        ]);

        return back();
    }

    public function ultimaEtiqueta(Request $request)
    {
        $resultado = $this->equipoService->ultimaEtiqueta(
            $request->empresa_id,
            $request->tipo_activo_id
        );

        return response()->json($resultado);
    }

    public function StoreChecklistSeguridad(StoreChecklistSeguridadRequest $request, $equipo)
    {
        $equipo = Equipo::findOrFail($equipo);

        $equipo->checklist_seguridad()->create([
            ...$request->validated(),
            'fecha_verificacion' => now(),
            'verificado_por' => auth()->id(),
            'creado_por' => auth()->id(),
        ]);

        return back()->with('success', 'Configuración creada.');
    }

    public function updateChecklistSeguridad(UpdateChecklistSeguridadRequest $request, $equipo)
    {
        $equipo = Equipo::findOrFail($equipo);

        $checklist = $equipo->checklist_seguridad()->first();

        if ($checklist) {
            $checklist->update([
                ...$request->validated(),
                'fecha_verificacion' => now(),
                'verificado_por' => auth()->id(),
                'actualizado_por' => auth()->id(),
            ]);
        } else {
            $equipo->checklist_seguridad()->create([
                ...$request->validated(),
                'fecha_verificacion' => now(),
                'verificado_por' => auth()->id(),
                'creado_por' => auth()->id(),
            ]);
        }

        return back()->with('success', 'Configuración guardada.');
    }
}
