<?php

namespace App\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;

/**
 * Llegó una notificación a la campana de un usuario: el front actualiza el contador al instante.
 * Se envía directo a Reverb después de responder (ver AppServiceProvider) y a prueba de fallos.
 */
class NotificacionRecibida implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets;

    /**
     * @param  array{titulo?: string, mensaje?: string, url?: string}  $datos
     */
    public function __construct(
        public int $usuarioId,
        public array $datos,
    ) {}

    /**
     * @return array<int, PrivateChannel>
     */
    public function broadcastOn(): array
    {
        return [new PrivateChannel("App.Models.User.{$this->usuarioId}")];
    }

    public function broadcastAs(): string
    {
        return 'notificacion.nueva';
    }

    /**
     * @return array{titulo: string|null, mensaje: string|null, url: string|null}
     */
    public function broadcastWith(): array
    {
        return [
            'titulo' => $this->datos['titulo'] ?? null,
            'mensaje' => $this->datos['mensaje'] ?? null,
            'url' => $this->datos['url'] ?? null,
        ];
    }
}
