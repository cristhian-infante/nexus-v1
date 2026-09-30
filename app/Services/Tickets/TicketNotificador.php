<?php

namespace App\Services\Tickets;

use App\Enums\EstadoTicket;
use App\Models\Ticket;
use App\Models\User;
use App\Notifications\AvisoTeams;
use App\Notifications\TicketNotificacion;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Notification;

/**
 * Decide a quién avisar en cada evento de un ticket. Nunca se avisa a quien hizo el cambio.
 *
 * | Evento                 | A quién                                              |
 * |------------------------|------------------------------------------------------|
 * | creado                 | quien reportó (acuse); el asignado, o quien reparte  |
 * | asignado               | el técnico asignado                                  |
 * | tomado                 | quien reportó ("está en atención")                   |
 * | respuesta de TI        | quien reportó                                        |
 * | respuesta del usuario  | el asignado                                          |
 * | nota interna           | el asignado                                          |
 * | esperando usuario      | quien reportó                                        |
 * | resuelto               | quien reportó (que confirme)                         |
 * | confirmado / reabierto | el asignado (o quien reparte si no hay)              |
 * | recordatorio / cierre  | quien reportó                                        |
 * | vencido                | el asignado y quien reparte                          |
 *
 * Teams (canal de TI): ticket nuevo, sin asignar y vencido.
 */
class TicketNotificador
{
    public function creado(Ticket $ticket, User $actor): void
    {
        $this->avisar([$ticket->creador], $ticket, 'creado', null, excluir: null);

        if ($ticket->asignado_id) {
            $this->avisar([$ticket->asignado], $ticket, 'asignado', 'La asignación automática', excluir: $actor);
            $this->teams($ticket, 'creado', 'Nuevo ticket');
        } else {
            $this->avisar($this->quienesReparten(), $ticket, 'sin_asignar', null, excluir: $actor);
            $this->teams($ticket, 'sin_asignar', 'Ticket sin asignar');
        }
    }

    public function asignado(Ticket $ticket, User $actor): void
    {
        $this->avisar([$ticket->asignado], $ticket, 'asignado', $actor->name, excluir: $actor);
    }

    public function tomado(Ticket $ticket, User $actor): void
    {
        $this->avisar([$ticket->creador], $ticket, 'en_atencion', $actor->name, excluir: $actor);
    }

    public function comentado(Ticket $ticket, User $autor, ?string $cuerpo, bool $esInterno): void
    {
        if ($esInterno) {
            $this->avisar([$ticket->asignado], $ticket, 'nota_interna', $autor->name, excluir: $autor);

            return;
        }

        $destino = $autor->id === $ticket->creador_id ? $this->atiende($ticket) : [$ticket->creador];
        $this->avisar($destino, $ticket, 'respuesta', $autor->name, excluir: $autor, detalle: $cuerpo);
    }

    public function estadoCambiado(Ticket $ticket, EstadoTicket $anterior, User $actor): void
    {
        $tipo = match ($ticket->estado) {
            EstadoTicket::EsperandoUsuario => 'esperando',
            EstadoTicket::Resuelto => 'resuelto',
            default => null,
        };

        if ($tipo && $anterior !== $ticket->estado) {
            $this->avisar([$ticket->creador], $ticket, $tipo, $actor->name, excluir: $actor, detalle: $tipo === 'resuelto' ? $ticket->solucion : null);
        }
    }

    public function confirmado(Ticket $ticket, User $actor): void
    {
        $this->avisar($this->atiende($ticket), $ticket, 'confirmado', $actor->name, excluir: $actor);
    }

    public function reabierto(Ticket $ticket, User $actor, string $motivo): void
    {
        $this->avisar($this->atiende($ticket), $ticket, 'reabierto', $actor->name, excluir: $actor, detalle: $motivo);
    }

    public function recordatorio(Ticket $ticket): void
    {
        $this->avisar([$ticket->creador], $ticket, 'recordatorio', null, excluir: null);
    }

    public function cerradoPorSilencio(Ticket $ticket): void
    {
        $this->avisar([$ticket->creador], $ticket, 'cerrado_silencio', null, excluir: null);
    }

    public function vencido(Ticket $ticket): void
    {
        $this->avisar([$ticket->asignado, ...$this->quienesReparten()], $ticket, 'vencido', null, excluir: null);
        $this->teams($ticket, 'vencido', 'Ticket vencido');
    }

    // =========================================================

    /**
     * @param  iterable<User|null>  $destinatarios
     */
    private function avisar(iterable $destinatarios, Ticket $ticket, string $tipo, ?string $actor, ?User $excluir, ?string $detalle = null): void
    {
        $usuarios = collect($destinatarios)
            ->filter(fn (?User $u) => $u && $u->estado && $u->id !== $excluir?->id)
            ->unique('id')
            ->values();

        if ($usuarios->isNotEmpty()) {
            Notification::send($usuarios, new TicketNotificacion($ticket, $tipo, $actor, $detalle));
        }
    }

    /**
     * Quien atiende: el asignado, o quien reparte si nadie lo tiene.
     *
     * @return list<User|null>
     */
    private function atiende(Ticket $ticket): array
    {
        return $ticket->asignado_id ? [$ticket->asignado] : $this->quienesReparten()->all();
    }

    /**
     * @return Collection<int, User>
     */
    private function quienesReparten(): Collection
    {
        return User::permission('soporte.tickets.repartir')->where('estado', true)->get();
    }

    private function teams(Ticket $ticket, string $tipo, string $titulo): void
    {
        if ($url = config('services.teams.webhook')) {
            Notification::route('teams', $url)->notify(new AvisoTeams($ticket, $tipo, $titulo));
        }
    }
}
