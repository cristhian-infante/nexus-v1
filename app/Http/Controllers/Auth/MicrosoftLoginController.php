<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\Seguridad\CuentaEntra;
use App\Services\Seguridad\CuentaEntraRechazada;
use App\Services\Seguridad\EntraLoginService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Laravel\Socialite\Facades\Socialite;
use Symfony\Component\HttpFoundation\RedirectResponse as SymfonyRedirect;
use Throwable;

class MicrosoftLoginController extends Controller
{
    /** Clave de sesión que indica que el usuario entró con Microsoft. */
    public const SESION_MICROSOFT = 'autenticado_con_microsoft';

    public function __construct(
        private readonly EntraLoginService $entra,
    ) {}

    /**
     * Envía al usuario a la pantalla de inicio de sesión de Microsoft.
     */
    public function redirect(): SymfonyRedirect
    {
        abort_unless(config('entra.login_habilitado'), 404);

        return Socialite::driver('microsoft')->redirect();
    }

    /**
     * Microsoft devuelve al usuario aquí tras autenticarse.
     */
    public function callback(Request $request): RedirectResponse
    {
        abort_unless(config('entra.login_habilitado'), 404);

        // El usuario canceló o Microsoft devolvió un error (por ejemplo, sin consentimiento)
        if ($request->filled('error')) {
            Log::info('Login Microsoft cancelado', ['error' => $request->input('error')]);

            return $this->volverAlLogin('No se completó el inicio de sesión con Microsoft.');
        }

        try {
            $cuentaMicrosoft = Socialite::driver('microsoft')->user();
            $cuenta = CuentaEntra::desdeSocialite($cuentaMicrosoft);
        } catch (Throwable $e) {
            // State inválido (sesión expirada), código ya usado o Microsoft no disponible
            // InvalidStateException llega sin mensaje: se registra la clase para poder diagnosticar
            Log::warning('Login Microsoft: no se pudo obtener la cuenta', [
                'tipo' => $e::class,
                'error' => $e->getMessage(),
            ]);

            return $this->volverAlLogin('No se pudo validar tu cuenta de Microsoft. Inténtalo de nuevo.');
        }

        try {
            $user = $this->entra->resolverUsuario($cuenta);
        } catch (CuentaEntraRechazada $e) {
            return $this->volverAlLogin($e->getMessage());
        }

        // Jefe inmediato del AD, para las solicitudes "para mí" (no bloquea el ingreso si falla)
        $this->entra->sincronizarJefe($user, $cuentaMicrosoft->token ?? null);

        Auth::login($user);
        $request->session()->regenerate();
        // EnsurePasswordChanged no exige cambiar la contraseña local en sesiones de Microsoft
        $request->session()->put(self::SESION_MICROSOFT, true);

        return redirect()->intended(route('dashboard'));
    }

    private function volverAlLogin(string $mensaje): RedirectResponse
    {
        return redirect()->route('login')->with('status', $mensaje);
    }
}
