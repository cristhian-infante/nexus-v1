<?php

namespace App\Console\Commands;

use App\Models\Equipo_Software;
use App\Models\Software;
use App\Services\Software\AsignacionLicencias;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

/**
 * Asigna licencia a las instalaciones que no tienen, con las licencias activas que tengan puestos libres.
 * Pensado para correrlo una vez sobre los equipos que ya existían; después se asigna solo al guardar.
 */
#[Signature('licencias:asignar')]
#[Description('Asigna licencias con puestos libres a las instalaciones que no tienen')]
class AsignarLicencias extends Command
{
    public function handle(AsignacionLicencias $asignacion): int
    {
        $asignadas = $asignacion->asignarPendientes();

        if ($asignadas === []) {
            $this->info('No hay licencias activas.');

            return self::SUCCESS;
        }

        $nombres = Software::whereIn('id', array_keys($asignadas))->get()->keyBy('id');
        $this->table(['Software', 'Asignadas ahora', 'Siguen sin licencia'], collect($asignadas)->map(fn (int $n, int $id) => [
            $nombres[$id]?->nombre_completo ?? "#{$id}",
            $n,
            Equipo_Software::where('software_id', $id)->whereNull('licencia_id')->count(),
        ])->values()->all());

        return self::SUCCESS;
    }
}
