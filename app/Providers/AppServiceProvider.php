<?php

namespace App\Providers;

use App\Events\NotificacionRecibida;
use App\Mail\GraphTransport;
use App\Models\Acta;
use App\Models\User;
use App\Policies\ActaPolicy;
use App\Services\Rrhh\DirectorioRrhh;
use App\Services\Rrhh\DirectorioRrhhHttp;
use App\Services\Rrhh\DirectorioRrhhNoConfigurado;
use Carbon\CarbonImmutable;
use Illuminate\Auth\Events\Login;
use Illuminate\Notifications\Events\NotificationSent;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Mail;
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
        // API de RR.HH.: por HTTP si hay RRHH_API_URL (la real o la simulada); si no, nunca encuentra a nadie
        $this->app->bind(DirectorioRrhh::class, fn () => config('services.rrhh.url')
            ? new DirectorioRrhhHttp(config('services.rrhh.url'), config('services.rrhh.token'))
            : new DirectorioRrhhNoConfigurado);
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

        // Correo por Microsoft Graph (MAIL_MAILER=graph)
        Mail::extend('graph', fn () => new GraphTransport(config('services.graph_mail')));

        // Campana en tiempo real: cada notificación guardada avisa al navegador del usuario, después de
        // responder y sin romper nada si Reverb no está disponible
        Event::listen(function (NotificationSent $event) {
            if ($event->channel !== 'database' || ! $event->notifiable instanceof User) {
                return;
            }
            $aviso = new NotificacionRecibida($event->notifiable->id, method_exists($event->notification, 'toArray') ? $event->notification->toArray($event->notifiable) : []);
            defer(fn () => rescue(fn () => event($aviso)));
        });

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
