<?php

namespace App\Console\Commands;

use App\Services\Seguridad\SincronizadorUsuariosEntra;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

/**
 * Trae los usuarios de Microsoft Entra a Nexus. Con --simular muestra lo que haría sin guardar.
 */
#[Signature('usuarios:sincronizar-entra {--simular : Muestra los cambios sin guardarlos} {--forzar : Desactiva aunque sean muchos usuarios}')]
#[Description('Sincroniza los usuarios de Nexus con Microsoft Entra (Graph)')]
class SincronizarUsuariosEntra extends Command
{
    public function handle(SincronizadorUsuariosEntra $sincronizador): int
    {
        $simular = (bool) $this->option('simular');

        try {
            $resultado = $sincronizador->sincronizar($simular, (bool) $this->option('forzar'));
        } catch (\Throwable $e) {
            $this->error($e->getMessage());

            return self::FAILURE;
        }

        if ($resultado['cambios'] !== []) {
            $this->table(['Acción', 'Nombre', 'Correo', 'Detalle'], $resultado['cambios']);
        }

        $this->info(collect($resultado['totales'])->map(fn ($total, $clave) => str_replace('_', ' ', $clave).": {$total}")->implode(' · '));

        if ($simular) {
            $this->warn('Simulación: no se guardó ningún cambio.');
        }

        return self::SUCCESS;
    }
}
