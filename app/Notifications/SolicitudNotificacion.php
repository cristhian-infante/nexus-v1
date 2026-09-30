<?php

namespace App\Notifications;

use App\Models\Solicitud;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

/**
 * Aviso del recorrido de una solicitud: a la campana al instante y, según el tipo, por correo
 * (en cola). Mismo esquema que TicketNotificacion.
 */
class SolicitudNotificacion extends Notification implements ShouldQueue
{
    use Queueable;

    /** tipo => [título, ícono (lucide), ¿correo?] */
    public const TIPOS = [
        'enviada' => ['Recibimos tu solicitud', 'inbox', true],
        'por_aprobar' => ['Solicitud por aprobar', 'clipboard-check', true],
        'avance' => ['Tu solicitud avanzó', 'circle-check', false],
        'aprobada' => ['Tu solicitud fue aprobada', 'circle-check', true],
        'para_ti' => ['Nueva solicitud aprobada', 'clipboard-list', true],
        'rechazada' => ['Tu solicitud fue rechazada', 'circle-x', true],
        'en_atencion' => ['Tu solicitud está en atención', 'hand', false],
        'asignada' => ['Te asignaron una solicitud', 'user-check', true],
        'completada' => ['Tu solicitud fue completada', 'party-popper', true],
    ];

    public function __construct(
        public Solicitud $solicitud,
        public string $tipo,
        public ?string $actor = null,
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
     * @return array<string, string>
     */
    public function viaConnections(): array
    {
        return ['database' => 'sync'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $this->solicitud->loadMissing(['correo', 'siga.accesos', 'sap', 'ia', 'equipo']);

        $correo = (new MailMessage)
            ->subject("[{$this->solicitud->codigo}] {$this->titulo()}")
            ->greeting('Hola '.str($notifiable->name)->before(' (')->trim()->before(' ')->toString().',')
            ->line($this->mensaje())
            ->line("**{$this->solicitud->codigo}** · {$this->solicitud->persona_nombre}")
            ->line('Pedido: '.$this->solicitud->resumen());

        if ($this->tipo === 'rechazada' && $this->solicitud->motivo_rechazo) {
            $correo->line('> '.str($this->solicitud->motivo_rechazo)->limit(300));
        }

        return $correo
            ->action($this->tipo === 'por_aprobar' ? 'Revisar y aprobar' : 'Ver solicitud', $this->url())
            ->salutation("Mesa de ayuda de TI\n\nEste es un mensaje automático de ".config('app.name').'.');
    }

    /**
     * @return array{tipo: string, titulo: string, mensaje: string, icono: string, codigo: string, url: string}
     */
    public function toArray(object $notifiable): array
    {
        return [
            'tipo' => $this->tipo,
            'titulo' => $this->titulo(),
            'mensaje' => $this->mensaje(),
            'icono' => self::TIPOS[$this->tipo][1] ?? 'bell',
            'codigo' => $this->solicitud->codigo,
            'url' => $this->url(),
        ];
    }

    public function titulo(): string
    {
        return self::TIPOS[$this->tipo][0] ?? 'Novedad en tu solicitud';
    }

    public function mensaje(): string
    {
        $quien = $this->actor ?? 'TI';
        $codigo = $this->solicitud->codigo;
        $persona = $this->solicitud->persona_nombre;

        return match ($this->tipo) {
            'enviada' => "Registramos tu solicitud {$codigo}. Te avisaremos cuando la aprueben.",
            'por_aprobar' => "{$this->solicitud->solicitante?->name} pide accesos o equipos para {$persona} ({$codigo}). Revísala para aprobarla o rechazarla.",
            'avance' => "{$quien} aprobó tu solicitud {$codigo}. Ahora la revisa gerencia.",
            'aprobada' => "Tu solicitud {$codigo} fue aprobada. TI se encargará de atenderla.",
            'para_ti' => "La solicitud {$codigo} para {$persona} fue aprobada y espera atención de TI.",
            'rechazada' => "{$quien} rechazó tu solicitud {$codigo}.",
            'en_atencion' => "{$quien} está atendiendo tu solicitud {$codigo}.",
            'asignada' => "{$quien} te asignó la solicitud {$codigo} para {$persona}.",
            'completada' => "TI completó tu solicitud {$codigo}. Los accesos y equipos pedidos ya están listos.",
            default => "Hay novedades en la solicitud {$codigo}.",
        };
    }

    private function url(): string
    {
        return route('soporte.solicitudes.show', $this->solicitud);
    }
}
