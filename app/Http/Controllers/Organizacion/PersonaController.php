<?php

namespace App\Http\Controllers\Organizacion;

use App\Models\Persona;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;    
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class PersonaController extends Controller implements HasMiddleware
{
    // middleware para controlar los permisos de acceso a las acciones del controlador
    public static function middleware(): array
    {
        return [
            new Middleware('permission:organizacion.personas.ver', only: ['index', 'search']),
            new Middleware('permission:organizacion.personas.ver-detalle', only: ['show']),
            new Middleware('permission:organizacion.personas.crear', only: ['create', 'store']),
            new Middleware('permission:organizacion.personas.editar', only: ['edit', 'update']),
            new Middleware('permission:organizacion.personas.eliminar', only: ['destroy']),
            new Middleware('permission:organizacion.personas.ver-papelera', only: ['trashed']),
            new Middleware('permission:organizacion.personas.restaurar', only: ['restore']),
            new Middleware('permission:organizacion.personas.eliminar-definitivo', only: ['forceDelete']),
        ];
    }

    // search function para buscar personas en la base de datos
    public function search(Request $request)
    {
        $documento = $request->get('documento');
        if (empty($documento)) {
            return response()->json([]);
        }
        $persona = Persona::with(['usuario:id,email',
                                  'empresa:id,ruc,razon_social,abreviatura',
                                  'sede:id,nombre,localidad',
                                  'cargo:id,nombre'])
                                  ->where('numero_documento', $documento)
                                  ->where('estado', true)
                                  ->first();
        if ($persona) {
            return response()->json([$persona]);
        }

        return response()->json([]);
    }
}