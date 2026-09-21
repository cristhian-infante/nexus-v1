<?php

namespace App\Providers;

use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;
use Illuminate\Database\Eloquent\Relations\Relation;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Event;
use Illuminate\Validation\ValidationException;
use Illuminate\Auth\Events\Login;   


use App\Models\Acta;
use App\Policies\ActaPolicy;
use Illuminate\Support\Facades\Gate;


class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();
        $this->shareInertiaData();

        Event::listen(function (Login $event) {
        if (! $event->user->estado) {
            Auth::logout();

            throw ValidationException::withMessages([
                'email' => 'Tu cuenta está inactiva. Contacta al administrador.',
            ]);
        }

        //REGISTRANDO LA POLICY DE ACTAS
        Gate::policy(Acta::class, ActaPolicy::class);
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