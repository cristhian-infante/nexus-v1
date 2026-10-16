<?php

namespace App\Http\Controllers\Inventario;

use App\Http\Controllers\Controller;
use App\Services\Inventario\CalidadDatosService;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;
use Inertia\Response;

/** Datos del inventario por corregir: MAC, series repetidas, licencias excedidas, actas sin firmar y software duplicado. */
class CalidadDatosController extends Controller implements HasMiddleware
{
    public static function middleware(): array
    {
        return [
            new Middleware('permission:inventario.equipos.editar'),
        ];
    }

    public function index(Request $request, CalidadDatosService $calidad): Response
    {
        $busqueda = $request->string('search')->toString();

        return Inertia::render('inventario/calidad-datos/index', [
            ...$calidad->resumen($busqueda),
            'search' => $busqueda,
            'diasParaFirmar' => CalidadDatosService::DIAS_PARA_FIRMAR,
        ]);
    }
}
