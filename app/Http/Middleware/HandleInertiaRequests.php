<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();

        return [
            ...parent::share($request),

            'name' => config('app.name'),

            'auth' => [
                'user' => $user ? [
                    'id'                   => $user->id,
                    'name'                 => $user->name,
                    'email'                => $user->email,
                    'email_verified_at'    => $user->email_verified_at,
                    'estado'               => $user->estado,
                    'must_change_password' => $user->must_change_password,
                    'persona_id'           => $user->persona_id,
                    // ✅ Persona cargada bajo demanda
                    'persona'              => $user->persona
                        ? [
                            'id'               => $user->persona->id,
                            'tipo_documento'   => $user->persona->tipo_documento,
                            'numero_documento' => $user->persona->numero_documento,
                            'nombres'          => $user->persona->nombres,
                            'apellidos'        => $user->persona->apellidos,
                            'correo'           => $user->persona->correo,
                            'departamento'     => $user->persona->departamento,
                            'ciudad'           => $user->persona->ciudad,
                            'pais'             => $user->persona->pais,
                            'empresa'          => $user->persona->empresa?->razon_social,
                            'sede'             => $user->persona->sede?->nombre,
                            'cargo'            => $user->persona->cargo?->nombre,
                        ]
                        : null,
                ] : null,
            ],

            'permissions' => $user
                ? $user->getAllPermissions()->pluck('name')
                : [],

            'sidebarOpen' => ! $request->hasCookie('sidebar_state')
                || $request->cookie('sidebar_state') === 'true',

            'empresa' => [
                'nombre' => config('empresa.nombre-path'),
                'ruc'    => config('empresa.ruc-path'),
                'logo'   => config('empresa.logo-path'),
                'fondo'  => config('empresa.fondo-path'),
            ],
        ];
    }
}