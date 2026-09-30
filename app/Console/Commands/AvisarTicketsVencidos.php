<?php

namespace App\Console\Commands;

use App\Models\Ticket;
use App\Services\Tickets\TicketNotificador;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

/**
 * Avisa al responsable y a quien reparte cuando un ticket pasa su plazo de resolución.
 * Una sola vez por vencimiento (aviso_vencimiento_at); si el plazo se corre y vuelve a vencer,
 * se avisa de nuevo.
 */
#[Signature('tickets:avisar-vencidos')]
#[Description('Avisa los tickets que pasaron su plazo de resolución')]
class AvisarTicketsVencidos extends Command
{
    public function handle(TicketNotificador $notificador): int
    {
        $vencidos = Ticket::query()
            ->vencidos()
            ->whereNull('aviso_vencimiento_at')
            ->with(['asignado', 'creador'])
            ->get();

        foreach ($vencidos as $ticket) {
            $ticket->forceFill(['aviso_vencimiento_at' => now()])->save();
            $notificador->vencido($ticket);
            $this->line("Vencido: {$ticket->codigo}");
        }

        $this->info("{$vencidos->count()} tickets vencidos avisados.");

        return self::SUCCESS;
    }
}
