<?php

namespace App\Notifications;

use App\Models\Ticket;
use App\Notifications\Canales\TeamsCanal;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Notification;

/**
 * Aviso de la mesa de ayuda al canal de Teams de TI (ticket nuevo, sin asignar, vencido).
 * Se envía en cola con Notification::route('teams', ...) y solo si hay webhook configurado.
 */
class AvisoTeams extends Notification implements ShouldQueue
{
    use Queueable;

    private const COLORES = ['creado' => 'accent', 'sin_asignar' => 'warning', 'vencido' => 'attention'];

    public function __construct(
        public Ticket $ticket,
        public string $tipo,
        public string $titulo,
    ) {
        $this->afterCommit();
    }

    /**
     * @return list<class-string>
     */
    public function via(object $notifiable): array
    {
        return [TeamsCanal::class];
    }

    /**
     * Tarjeta adaptable (formato que aceptan los webhooks de Workflows).
     *
     * @return array<string, mixed>
     */
    public function toTeams(object $notifiable): array
    {
        $this->ticket->loadMissing(['categoria:id,nombre', 'creador:id,name', 'asignado:id,name', 'sede:id,nombre']);

        $datos = array_filter([
            'Categoría' => $this->ticket->categoria?->nombre,
            'Prioridad' => $this->ticket->prioridad->etiqueta(),
            'Reportó' => $this->ticket->creador?->name,
            'Sede' => $this->ticket->sede?->nombre,
            'Responsable' => $this->ticket->asignado?->name ?? 'Sin asignar',
        ]);

        return [
            'type' => 'message',
            'attachments' => [[
                'contentType' => 'application/vnd.microsoft.card.adaptive',
                'content' => [
                    '$schema' => 'http://adaptivecards.io/schemas/adaptive-card.json',
                    'type' => 'AdaptiveCard',
                    'version' => '1.4',
                    'body' => [
                        [
                            'type' => 'TextBlock',
                            'text' => "{$this->titulo}: {$this->ticket->codigo}",
                            'weight' => 'Bolder',
                            'size' => 'Medium',
                            'color' => self::COLORES[$this->tipo] ?? 'default',
                        ],
                        ['type' => 'TextBlock', 'text' => $this->ticket->titulo, 'wrap' => true],
                        [
                            'type' => 'FactSet',
                            'facts' => collect($datos)->map(fn ($valor, $nombre) => ['title' => $nombre, 'value' => (string) $valor])->values()->all(),
                        ],
                    ],
                    'actions' => [[
                        'type' => 'Action.OpenUrl',
                        'title' => 'Ver ticket',
                        'url' => route('soporte.tickets.show', $this->ticket),
                    ]],
                ],
            ]],
        ];
    }
}
