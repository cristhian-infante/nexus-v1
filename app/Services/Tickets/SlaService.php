<?php

namespace App\Services\Tickets;

use App\Enums\EstadoTicket;
use App\Models\Ticket;
use App\Models\TicketSla;
use Carbon\CarbonInterface;

/**
 * Plazos de atención (SLA) de un ticket.
 *
 * El reloj corre solo mientras TI tiene la pelota: Nuevo y En progreso. Se detiene cuando se
 * espera al usuario o el ticket está resuelto/cerrado, y al volver a correr los plazos se corren
 * lo que duró la pausa. Así un usuario que tarda dos días en contestar no le cuenta a TI.
 *
 * Horas corridas (no hábiles): es lo que usaba el helpdesk y lo que se puede explicar sin tabla.
 */
class SlaService
{
    /** Con menos de este porcentaje del plazo restante, el ticket pasa a "por vencer". */
    public const PORCENTAJE_POR_VENCER = 0.25;

    /** Calcula los plazos al crear el ticket (o al cambiar su prioridad). */
    public function calcularPlazos(Ticket $ticket): void
    {
        $sla = TicketSla::dePrioridad($ticket->prioridad);
        if (! $sla) {
            $ticket->vence_respuesta_at = null;
            $ticket->vence_resolucion_at = null;

            return;
        }

        $inicio = ($ticket->created_at ?? now())->copy()->addSeconds($ticket->segundos_en_pausa);

        $ticket->vence_respuesta_at = $inicio->copy()->addHours($sla->horas_respuesta);
        $ticket->vence_resolucion_at = $inicio->copy()->addHours($sla->horas_resolucion);
        // Plazo nuevo: si vuelve a vencer, se avisa de nuevo
        $ticket->aviso_vencimiento_at = null;
    }

    /** Detiene o reanuda el reloj según el estado nuevo. */
    public function alCambiarEstado(Ticket $ticket, EstadoTicket $anterior, EstadoTicket $nuevo): void
    {
        $corria = $this->corre($anterior);
        $corre = $this->corre($nuevo);

        if ($corria && ! $corre) {
            $ticket->pausado_desde ??= now();
        } elseif (! $corria && $corre) {
            $this->reanudar($ticket);
        }

        // Resolver sin haber escrito nunca cuenta como respuesta: el usuario recibió una solución
        if ($nuevo === EstadoTicket::Resuelto) {
            $ticket->primera_respuesta_at ??= now();
        }
    }

    /** El primer mensaje público de TI es la primera respuesta. */
    public function registrarPrimeraRespuesta(Ticket $ticket): void
    {
        $ticket->primera_respuesta_at ??= now();
    }

    /**
     * Estado de los dos plazos, listo para mostrar.
     *
     * @return array{
     *     respuesta: array{estado: string, vence_at: string|null, cumplida_at: string|null},
     *     resolucion: array{estado: string, vence_at: string|null, restante_segundos: int|null, pausado_desde: string|null}
     * }
     */
    public function estado(Ticket $ticket): array
    {
        return [
            'respuesta' => $this->estadoRespuesta($ticket),
            'resolucion' => $this->estadoResolucion($ticket),
        ];
    }

    /**
     * @return array{estado: string, vence_at: string|null, cumplida_at: string|null}
     */
    private function estadoRespuesta(Ticket $ticket): array
    {
        $vence = $ticket->vence_respuesta_at;
        $respondida = $ticket->primera_respuesta_at;

        $estado = match (true) {
            $vence === null => 'sin_plazo',
            $respondida !== null => $respondida->lte($vence) ? 'cumplida' : 'incumplida',
            now()->gt($vence) => 'vencida',
            default => 'pendiente',
        };

        return [
            'estado' => $estado,
            'vence_at' => $vence?->toIso8601String(),
            'cumplida_at' => $respondida?->toIso8601String(),
        ];
    }

    /**
     * @return array{estado: string, vence_at: string|null, restante_segundos: int|null, pausado_desde: string|null}
     */
    private function estadoResolucion(Ticket $ticket): array
    {
        $vence = $ticket->vence_resolucion_at;
        $restante = null;

        if ($vence === null) {
            $estado = 'sin_plazo';
        } elseif ($ticket->resuelto_at !== null) {
            $estado = $ticket->resuelto_at->lte($vence) ? 'cumplida' : 'incumplida';
        } elseif ($ticket->pausado_desde !== null) {
            // Congelado: lo que quedaba al pausar
            $restante = (int) $ticket->pausado_desde->diffInSeconds($vence, false);
            $estado = 'pausada';
        } else {
            $restante = (int) now()->diffInSeconds($vence, false);
            $plazoTotal = max(1, (int) $ticket->created_at->copy()->addSeconds($ticket->segundos_en_pausa)->diffInSeconds($vence));

            $estado = match (true) {
                $restante <= 0 => 'vencida',
                $restante < $plazoTotal * self::PORCENTAJE_POR_VENCER => 'por_vencer',
                default => 'a_tiempo',
            };
        }

        return [
            'estado' => $estado,
            'vence_at' => $vence?->toIso8601String(),
            'restante_segundos' => $restante,
            'pausado_desde' => $ticket->pausado_desde?->toIso8601String(),
        ];
    }

    private function reanudar(Ticket $ticket): void
    {
        if ($ticket->pausado_desde === null) {
            return;
        }

        $pausa = (int) $ticket->pausado_desde->diffInSeconds(now());
        $ticket->segundos_en_pausa += $pausa;
        $ticket->vence_resolucion_at = $this->correr($ticket->vence_resolucion_at, $pausa);
        $ticket->aviso_vencimiento_at = null;
        if ($ticket->primera_respuesta_at === null) {
            $ticket->vence_respuesta_at = $this->correr($ticket->vence_respuesta_at, $pausa);
        }
        $ticket->pausado_desde = null;
    }

    private function correr(?CarbonInterface $fecha, int $segundos): ?CarbonInterface
    {
        return $fecha?->copy()->addSeconds($segundos);
    }

    /** El reloj corre mientras la atención depende de TI. */
    private function corre(EstadoTicket $estado): bool
    {
        return in_array($estado, [EstadoTicket::Nuevo, EstadoTicket::EnProgreso], true);
    }
}
