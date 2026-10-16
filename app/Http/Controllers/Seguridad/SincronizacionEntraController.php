<?php

namespace App\Http\Controllers\Seguridad;

use App\Http\Controllers\Controller;
use App\Services\Seguridad\SincronizadorUsuariosEntra;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

/** Botón "Sincronizar con Microsoft" de Seguridad → Usuarios: primero se simula, luego se aplica. */
class SincronizacionEntraController extends Controller implements HasMiddleware
{
    public static function middleware(): array
    {
        return [
            new Middleware('permission:seguridad.usuarios.crear'),
        ];
    }

    public function __invoke(Request $request, SincronizadorUsuariosEntra $sincronizador): JsonResponse
    {
        $datos = $request->validate([
            'simular' => ['required', 'boolean'],
            'forzar' => ['sometimes', 'boolean'],
        ]);

        try {
            return response()->json($sincronizador->sincronizar($datos['simular'], $datos['forzar'] ?? false));
        } catch (\Throwable $e) {
            report($e);

            return response()->json(['message' => $e->getMessage()], 422);
        }
    }
}
