<?php

namespace App\Http\Middleware;

use App\Http\Controllers\Auth\MicrosoftLoginController;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsurePasswordChanged
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        // Quien entró con Microsoft no usa la contraseña local: no se le exige cambiarla
        if (! $user || ! $user->must_change_password || $request->session()->get(MicrosoftLoginController::SESION_MICROSOFT)) {
            return $next($request);
        }

        $allowedRoutes = [
            'password.force-change',
            'password.force-change.update',
            'logout',
        ];

        if (in_array($request->route()?->getName(), $allowedRoutes)) {
            return $next($request);
        }

        return redirect()->route('password.force-change');
    }
}
