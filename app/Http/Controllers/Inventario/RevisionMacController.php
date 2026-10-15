<?php

namespace App\Http\Controllers\Inventario;

use App\Http\Controllers\Controller;
use App\Http\Requests\Inventario\Equipo\ActualizarMacRequest;
use App\Models\Equipo;
use App\Services\Inventario\Equipos\RevisionMacService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;
use Inertia\Response;

/** Equipos con la MAC incompleta o repetida, y su corrección en la misma pantalla. */
class RevisionMacController extends Controller implements HasMiddleware
{
    public function __construct(private RevisionMacService $revisionMac) {}

    public static function middleware(): array
    {
        return [
            new Middleware('permission:inventario.equipos.editar'),
        ];
    }

    public function index(): Response
    {
        return Inertia::render('inventario/equipos/revision-mac/index', [
            'equipos' => $this->revisionMac->equiposConProblemas(),
        ]);
    }

    public function update(ActualizarMacRequest $request, Equipo $equipo): RedirectResponse
    {
        $equipo->update([
            'mac_wifi' => RevisionMacService::formatear($request->validated('mac_wifi')),
            'mac_ethernet' => RevisionMacService::formatear($request->validated('mac_ethernet')),
            'actualizado_por' => $request->user()->id,
        ]);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => "MAC de {$equipo->etiqueta} actualizada.",
        ]);

        return back();
    }
}
