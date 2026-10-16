<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Mesa de ayuda: recordatorio y cierre de los tickets resueltos que nadie confirmó
Schedule::command('tickets:cerrar-resueltos')->dailyAt('02:00')->withoutOverlapping();

// Mesa de ayuda: aviso de los tickets que pasaron su plazo de resolución
Schedule::command('tickets:avisar-vencidos')->everyFifteenMinutes()->withoutOverlapping();

// Vacaciones: pendientes → gozando el día de inicio, y gozando → gozado al terminar
Schedule::command('vacaciones:actualizar-estados')->dailyAt('00:05')->withoutOverlapping();

// Usuarios desde Microsoft Entra: altas, cambios y ceses (ENTRA_SINCRONIZACION_PROGRAMADA=true)
Schedule::command('usuarios:sincronizar-entra')->dailyAt('01:30')->withoutOverlapping()
    ->when(fn () => config('entra.sincronizacion_programada'));
