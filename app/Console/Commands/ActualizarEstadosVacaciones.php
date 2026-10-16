<?php

namespace App\Console\Commands;

use App\Services\Vacaciones\VacacionService;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

/**
 * Cada madrugada: las vacaciones aprobadas pasan a gozando el día que empiezan y a gozado
 * el día después de terminar.
 */
#[Signature('vacaciones:actualizar-estados')]
#[Description('Pasa las vacaciones a gozando o gozado según sus fechas')]
class ActualizarEstadosVacaciones extends Command
{
    public function handle(VacacionService $vacaciones): int
    {
        $cambiadas = $vacaciones->actualizarEstados();

        $this->info("{$cambiadas} vacaciones cambiaron de estado.");

        return self::SUCCESS;
    }
}
