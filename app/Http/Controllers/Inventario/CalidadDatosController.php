<?php

namespace App\Http\Controllers\Inventario;

use App\Http\Controllers\Controller;
use App\Services\Inventario\CalidadDatosService;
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

    public function index(CalidadDatosService $calidad): Response
    {
        return Inertia::render('inventario/calidad-datos/index', [
            ...$calidad->resumen(),
            'diasParaFirmar' => CalidadDatosService::DIAS_PARA_FIRMAR,
            'limiteSinActa' => CalidadDatosService::LIMITE_SIN_ACTA,
        ]);
    }
}
