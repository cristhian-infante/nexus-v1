<?php

namespace App\Console\Commands;

use App\Enums\EstadoTicket;
use App\Models\Ticket;
use App\Services\Tickets\TicketService;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

/**
 * Recuerda y cierra los tickets resueltos que quien reportó nunca confirmó.
 *
 * Dos pasos, no uno: a los N días un recordatorio y a los M días el cierre, pero solo si el
 * recordatorio lleva días enviado. Así la primera corrida no cierra de golpe los tickets viejos
 * que nunca recibieron aviso: esa noche se les recuerda y recién días después se cierran.
 * El cierre no es el final: quien reportó puede reabrirlo.
 */
#[Signature('tickets:cerrar-resueltos {--simular : Muestra lo que haría sin cambiar nada}')]
#[Description('Recuerda y cierra los tickets resueltos que nadie confirmó')]
class CerrarTicketsResueltos extends Command
{
    public function handle(TicketService $tickets): int
    {
        $simular = (bool) $this->option('simular');
        $diasRecordatorio = (int) config('tickets.cierre.dias_recordatorio');
        $diasCierre = (int) config('tickets.cierre.dias_cierre');
        $diasGracia = (int) config('tickets.cierre.dias_gracia');

        $sinRecordatorio = Ticket::query()
            ->where('estado', EstadoTicket::Resuelto)
            ->whereNull('recordatorio_cierre_at')
            ->where('resuelto_at', '<=', now()->subDays($diasRecordatorio))
            ->get();

        $paraCerrar = Ticket::query()
            ->where('estado', EstadoTicket::Resuelto)
            ->where('resuelto_at', '<=', now()->subDays($diasCierre))
            ->where('recordatorio_cierre_at', '<=', now()->subDays($diasGracia))
            ->get();

        foreach ($sinRecordatorio as $ticket) {
            $this->line("Recordatorio: {$ticket->codigo}");
            if (! $simular) {
                $tickets->registrarRecordatorioCierre($ticket);
            }
        }

        foreach ($paraCerrar as $ticket) {
            $this->line("Cierre por silencio: {$ticket->codigo}");
            if (! $simular) {
                $tickets->cerrarPorSilencio($ticket);
            }
        }

        $this->info(sprintf(
            '%s%d recordatorios y %d cierres.',
            $simular ? '[Simulación] ' : '',
            $sinRecordatorio->count(),
            $paraCerrar->count(),
        ));

        return self::SUCCESS;
    }
}
