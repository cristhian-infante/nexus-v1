<?php

namespace App\Notifications;

use App\Models\Ticket;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

/**
 * Aviso de la mesa de ayuda a una persona: queda en la campana de Nexus y, según el tipo, llega por
 * correo. La campana se guarda al instante (conexión sync); el correo va en cola para que un
 * servidor lento nunca frene a quien guarda el ticket.
 */
class TicketNotificacion extends Notification implements ShouldQueue
{
    use Queueable;

    /**
     * tipo => [título, ícono (lucide), ¿correo?]. El texto del mensaje sale de mensaje().
     */
    public const TIPOS = [
        'creado' => ['Recibimos tu ticket', 'inbox', true],
        'asignado' => ['Te asignaron un ticket', 'user-check', true],
        'sin_asignar' => ['Ticket sin asignar', 'user-x', true],
        'en_atencion' => ['Tu ticket está en atención', 'hand', false],
        'respuesta' => ['Nueva respuesta', 'message-square', true],
        'nota_interna' => ['Nueva nota interna', 'lock', false],
        'esperando' => ['TI necesita tu respuesta', 'message-circle-question', true],
        'resuelto' => ['Tu ticket fue resuelto', 'circle-check', true],
        'confirmado' => ['Solución confirmada', 'circle-check', false],
        'reabierto' => ['Ticket reabierto', 'rotate-ccw', true],
        'recordatorio' => ['¿Se solucionó tu problema?', 'bell-ring', true],
        'cerrado_silencio' => ['Ticket cerrado automáticamente', 'archive', true],
        'vencido' => ['Ticket vencido', 'alarm-clock', true],
    ];

    public function __construct(
        public Ticket $ticket,
        public string $tipo,
        public ?string $actor = null,
        public ?string $detalle = null,
    ) {
        $this->afterCommit();
    }

    /**
     * @return list<string>
     */
    public function via(object $notifiable): array
    {
        $conCorreo = (self::TIPOS[$this->tipo][2] ?? false) && filled($notifiable->email ?? null);

        return $conCorreo ? ['database', 'mail'] : ['database'];
    }

    /**
     * La campana al instante; el correo, por la cola por defecto.
     *
     * @return array<string, string>
     */
    public function viaConnections(): array
    {
        return ['database' => 'sync'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $correo = (new MailMessage)
            ->subject("[{$this->ticket->codigo}] {$this->titulo()}")
            ->greeting('Hola '.str($notifiable->name)->before(' (')->trim()->before(' ')->toString().',')
            ->line($this->mensaje())
            ->line("**{$this->ticket->codigo}** · {$this->ticket->titulo}");

        if ($this->detalle) {
            $correo->line('> '.str($this->detalle)->limit(300));
        }

        return $correo
            ->action('Ver ticket', $this->url())
            ->salutation("Mesa de ayuda de TI\n\nEste es un mensaje automático de ".config('app.name').'.');
    }

    /**
     * Lo que guarda la campana.
     *
     * @return array{tipo: string, titulo: string, mensaje: string, icono: string, ticket_id: int, codigo: string, url: string}
     */
    public function toArray(object $notifiable): array
    {
        return [
            'tipo' => $this->tipo,
            'titulo' => $this->titulo(),
            'mensaje' => $this->mensaje(),
            'icono' => self::TIPOS[$this->tipo][1] ?? 'bell',
            'ticket_id' => $this->ticket->id,
            'codigo' => $this->ticket->codigo,
            'url' => $this->url(),
        ];
    }

    public function titulo(): string
    {
        return self::TIPOS[$this->tipo][0] ?? 'Novedad en tu ticket';
    }

    public function mensaje(): string
    {
        $quien = $this->actor ?? 'TI';
        $codigo = $this->ticket->codigo;

        return match ($this->tipo) {
            'creado' => "Registramos tu ticket {$codigo}. Te avisaremos cuando haya novedades.",
            'asignado' => "{$quien} te asignó el ticket {$codigo}.",
            'sin_asignar' => "El ticket {$codigo} no tiene responsable: nadie cubre su zona y categoría.",
            'en_atencion' => "{$quien} está atendiendo tu ticket {$codigo}.",
            'respuesta' => "{$quien} respondió en el ticket {$codigo}.",
            'nota_interna' => "{$quien} agregó una nota interna en {$codigo}.",
            'esperando' => "{$quien} necesita más información para continuar con tu ticket {$codigo}.",
            'resuelto' => "{$quien} marcó tu ticket {$codigo} como resuelto. Confírmalo o, si sigue fallando, reábrelo.",
            'confirmado' => "{$quien} confirmó que el ticket {$codigo} quedó solucionado.",
            'reabierto' => "{$quien} reabrió el ticket {$codigo}: el problema sigue.",
            'recordatorio' => "Tu ticket {$codigo} está resuelto y espera tu confirmación. Si no respondes, se cerrará automáticamente.",
            'cerrado_silencio' => "Tu ticket {$codigo} se cerró porque no se confirmó a tiempo. Si el problema sigue, puedes reabrirlo.",
            'vencido' => "El ticket {$codigo} pasó su plazo de resolución.",
            default => "Hay novedades en el ticket {$codigo}.",
        };
    }

    private function url(): string
    {
        return route('soporte.tickets.show', $this->ticket);
    }
}
