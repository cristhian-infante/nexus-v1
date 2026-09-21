<?php

namespace App\Http\Controllers\Operaciones;
use App\Http\Controllers\Controller;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;


class SolicitudController extends Controller implements HasMiddleware
{
    public static function middleware(): array
    {
        return [
            new Middleware('permission:operaciones.solicitudes.ver', only: ['show']),
            
        ];
    }
    //Index de solicitudes
    public function index(){
        abort(503, 'Estamos mejorando el módulo de solicitudes');
    }
}
