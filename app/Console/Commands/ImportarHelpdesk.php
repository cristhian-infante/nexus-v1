<?php

namespace App\Console\Commands;

use App\Services\Migracion\ImportadorHelpdesk;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

/**
 * Migra tickets y solicitudes del helpdesk anterior (conexión `helpdesk`, variables HELPDESK_DB_*).
 *
 *   php artisan helpdesk:importar --simular                      # muestra qué haría, sin guardar
 *   php artisan helpdesk:importar --media=/ruta/helpdesk/media   # importa, copiando los adjuntos
 *   php artisan helpdesk:importar --desplazar-existentes         # si Nexus ya usó esos números
 *
 * Se puede correr varias veces: lo ya importado se salta.
 */
#[Signature('helpdesk:importar
    {--simular : Muestra lo que haría y deshace todo}
    {--media= : Carpeta media del helpdesk, para copiar los adjuntos}
    {--desplazar-existentes : Renumera los tickets y solicitudes de Nexus que choquen con los del helpdesk}
    {--solo= : tickets o solicitudes}')]
#[Description('Importa tickets y solicitudes del helpdesk anterior conservando sus números')]
class ImportarHelpdesk extends Command
{
    public function handle(ImportadorHelpdesk $importador): int
    {
        $solo = $this->option('solo');
        if ($solo !== null && ! in_array($solo, ['tickets', 'solicitudes'], true)) {
            $this->error('--solo acepta "tickets" o "solicitudes".');

            return self::INVALID;
        }

        $simular = (bool) $this->option('simular');

        try {
            $resultado = $importador->importar($simular, $this->option('media'), (bool) $this->option('desplazar-existentes'), $solo);
        } catch (\Throwable $e) {
            $this->error($e->getMessage());

            return self::FAILURE;
        }

        $this->table(['Concepto', 'Cantidad'], collect($resultado['conteo'])->map(fn ($n, $k) => [str_replace('_', ' ', $k), $n])->values()->all());

        foreach ($resultado['avisos'] as $aviso) {
            $this->warn($aviso);
        }

        $this->info($simular ? '[Simulación] No se guardó nada.' : 'Importación terminada.');

        return self::SUCCESS;
    }
}
