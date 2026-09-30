<?php

namespace App\Http\Controllers\Solicitudes;

use App\Http\Controllers\Controller;
use App\Http\Requests\Solicitudes\AreaRequest;
use App\Models\Area;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Áreas y sus aprobadores de solicitudes (jefe y gerente).
 */
class AreaController extends Controller implements HasMiddleware
{
    public static function middleware(): array
    {
        return [new Middleware('permission:soporte.solicitudes.configurar')];
    }

    public function index(): Response
    {
        return Inertia::render('soporte/solicitudes/Areas', [
            'areas' => Area::query()
                ->with(['padre:id,nombre', 'jefe:id,name', 'gerente:id,name'])
                ->withCount('solicitudes')
                ->orderBy('nombre')
                ->get()
                ->map(fn (Area $a) => [
                    'id' => $a->id,
                    'nombre' => $a->nombre,
                    'padre_id' => $a->padre_id,
                    'padre' => $a->padre?->nombre,
                    'jefe_id' => $a->jefe_id,
                    'jefe' => $a->jefe?->name,
                    'gerente_id' => $a->gerente_id,
                    'gerente' => $a->gerente?->name,
                    'estado' => $a->estado,
                    'solicitudes_count' => $a->solicitudes_count,
                ]),
            // Cualquier usuario activo puede aprobar: los jefes y gerentes no necesitan rol en Nexus
            'usuarios' => User::where('estado', true)->orderBy('name')->get(['id', 'name', 'email']),
        ]);
    }

    public function store(AreaRequest $request): RedirectResponse
    {
        Area::create($request->validated());

        return $this->toast('Área creada.');
    }

    /** Crea las áreas que faltan con los departamentos del AD de los usuarios. */
    public function sincronizarAd(): RedirectResponse
    {
        $creadas = Area::sincronizarConAd();

        return $this->toast(match ($creadas) {
            0 => 'Todos los departamentos del AD ya tienen su área.',
            1 => 'Se creó 1 área desde el AD. Ponle su jefe y gerente.',
            default => "Se crearon {$creadas} áreas desde el AD. Ponles su jefe y gerente.",
        });
    }

    public function update(AreaRequest $request, Area $area): RedirectResponse
    {
        $area->update($request->validated());

        return $this->toast('Área actualizada. Las solicitudes nuevas usarán estos aprobadores.');
    }

    public function destroy(Area $area): RedirectResponse
    {
        if ($area->solicitudes()->exists()) {
            throw ValidationException::withMessages(['eliminar' => 'El área tiene solicitudes: desactívala en lugar de eliminarla.']);
        }

        $area->delete();

        return $this->toast('Área eliminada.');
    }

    private function toast(string $mensaje): RedirectResponse
    {
        Inertia::flash('toast', ['type' => 'success', 'message' => $mensaje]);

        return back();
    }
}
