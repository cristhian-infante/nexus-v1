<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Mesa de ayuda: recordatorio y cierre de los tickets resueltos que nadie confirmó
Schedule::command('tickets:cerrar-resueltos')->dailyAt('02:00')->withoutOverlapping();
