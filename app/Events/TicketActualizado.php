<?php

namespace App\Events;

use App\Models\Ticket;
use App\Models\User;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

/**
 * Aviso en tiempo real de que un ticket cambió.
 *
 * No lleva contenido (ni el comentario ni la solución): solo "cambió el TK-00012". La pantalla
 * vuelve a pedir sus datos al servidor, que filtra por permisos, así que nada sensible viaja por
 * el socket.

Se envía directo a Reverb, sin pasar por la cola (la cola agregaba segundos de demora), pero
recién después de responder al usuario y a prueba de fallos: si Reverb no está disponible, el
error queda en el log y el guardado del ticket no se ve afectado. Usar TicketActualizado::avisar().
 *
 * Canales:
 * - tickets.{id}        quien puede ver el ticket (reportó o TI)
 * - tickets.{id}.ti     solo TI: notas internas, que quien reportó no debe ni enterarse que existen
 * - soporte.tickets     bandeja de TI
 * - App.Models.User.{id} bandeja de quien reportó
 */
class TicketActualizado implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public int $ticketId,
        public string $codigo,
        public int $creadorId,
        public string $accion,
        public ?int $actorId = null,
        public ?string $actor = null,
    ) {}

    public static function de(Ticket $ticket, string $accion, ?User $actor): self
    {
        return new self($ticket->id, $ticket->codigo, $ticket->creador_id, $accion, $actor?->id, $actor?->name);
    }

    /**
     * Programa el aviso para después de enviar la respuesta (y del commit), sin romper nada si falla.
     */
    public static function avisar(Ticket $ticket, string $accion, ?User $actor): void
    {
        $evento = self::de($ticket, $accion, $actor);

        defer(fn () => rescue(fn () => event($evento)));
    }

    public function esInterno(): bool
    {
        return $this->accion === 'nota_interna';
    }

    /**
     * @return array<int, PrivateChannel>
     */
    public function broadcastOn(): array
    {
        if ($this->esInterno()) {
            return [
                new PrivateChannel("tickets.{$this->ticketId}.ti"),
                new PrivateChannel('soporte.tickets'),
            ];
        }

        return [
            new PrivateChannel("tickets.{$this->ticketId}"),
            new PrivateChannel('soporte.tickets'),
            new PrivateChannel("App.Models.User.{$this->creadorId}"),
        ];
    }

    public function broadcastAs(): string
    {
        return 'ticket.actualizado';
    }

    /**
     * @return array{ticket_id: int, codigo: string, accion: string, actor_id: int|null, actor: string|null}
     */
    public function broadcastWith(): array
    {
        return [
            'ticket_id' => $this->ticketId,
            'codigo' => $this->codigo,
            'accion' => $this->accion,
            'actor_id' => $this->actorId,
            'actor' => $this->actor,
        ];
    }
}
