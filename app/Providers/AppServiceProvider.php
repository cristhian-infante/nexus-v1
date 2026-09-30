<?php

namespace App\Providers;

use App\Models\Acta;
use App\Policies\ActaPolicy;
use App\Services\Rrhh\DirectorioRrhh;
use App\Services\Rrhh\DirectorioRrhhNoConfigurado;
use Carbon\CarbonImmutable;
use Illuminate\Auth\Events\Login;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use SocialiteProviders\Manager\SocialiteWasCalled;
use SocialiteProviders\Microsoft\Provider as MicrosoftProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        // API de RR.HH.: reemplazar por la implementación real cuando se tenga su documentación
        $this->app->bind(DirectorioRrhh::class, DirectorioRrhhNoConfigurado::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();
        $this->shareInertiaData();

        // Antes se registraba dentro del listener de Login (solo en la petición de inicio de sesión)
        Gate::policy(Acta::class, ActaPolicy::class);

        // Proveedor comunitario de Socialite para Microsoft Entra ID
        Event::listen(function (SocialiteWasCalled $event) {
            $event->extendSocialite('microsoft', MicrosoftProvider::class);
        });

        Event::listen(function (Login $event) {
            if (! $event->user->estado) {
                Auth::logout();

                throw ValidationException::withMessages([
                    'email' => 'Tu cuenta está inactiva. Contacta al administrador.',
                ]);
            }
        });
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }

    /**
     * Share Inertia data with all views.
     */
    protected function shareInertiaData(): void
    {
        Inertia::share([
            'auth' => function () {
                if (Auth::check()) {
                    $user = Auth::user();

                    return [
                        'user' => $user,
                        'permissions' => $user->getAllPermissions()->pluck('name'),
                    ];
                }

                return [
                    'user' => null,
                    'permissions' => [],
                ];
            },
        ]);
    }
}
