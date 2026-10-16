<?php

namespace App\Notifications;

use App\Models\Vacacion;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

/**
 * Aviso del recorrido de unas vacaciones: a la campana al instante y, según el tipo, por correo
 * (en cola). Mismo esquema que SolicitudNotificacion.
 */
class VacacionNotificacion extends Notification implements ShouldQueue
{
    use Queueable;

    /** tipo => [título, ícono (lucide), ¿correo?] */
    public const TIPOS = [
        'cargar_formato' => ['Sube tu formato de vacaciones', 'file-up', true],
        'formato_subido' => ['Formato de vacaciones por revisar', 'file-check', true],
        'observada' => ['Revisa tu formato de vacaciones', 'file-warning', true],
        'aprobada' => ['Tus vacaciones fueron aprobadas', 'circle-check', true],
        'anulada' => ['Tus vacaciones fueron anuladas', 'circle-x', true],
    ];

    public function __construct(
        public Vacacion $vacacion,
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
        $correo = (new MailMessage)
            ->subject("[Vacaciones {$this->vacacion->codigo}] {$this->titulo()}")
            ->greeting('Hola '.str($notifiable->name)->before(' (')->trim()->before(' ')->toString().',')
            ->line($this->mensaje());

        if ($this->tipo === 'observada' && $this->vacacion->motivo) {
            $correo->line('> '.str($this->vacacion->motivo)->limit(300));
        }

        return $correo
            ->action($this->tipo === 'cargar_formato' || $this->tipo === 'observada' ? 'Subir mi formato' : 'Ver vacaciones', $this->url())
            ->salutation('Este es un mensaje automático de '.config('app.name').'.');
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
            'codigo' => "Vacaciones {$this->vacacion->codigo}",
            'url' => $this->url(),
        ];
    }

    public function titulo(): string
    {
        return self::TIPOS[$this->tipo][0] ?? 'Novedad en tus vacaciones';
    }

    public function mensaje(): string
    {
        $quien = $this->actor ?? 'RR.HH.';
        $periodo = $this->vacacion->fecha_inicio->format('d/m/Y').' al '.$this->vacacion->fecha_fin->format('d/m/Y');
        $colaborador = $this->vacacion->colaborador?->name;

        return match ($this->tipo) {
            'cargar_formato' => "{$quien} registró tus vacaciones del {$periodo} ({$this->vacacion->dias} días). Sube tu formato de vacaciones en Excel para continuar.",
            'formato_subido' => "{$colaborador} subió su formato de vacaciones del {$periodo}. Revísalo y fírmalo.",
            'observada' => "{$quien} devolvió tu formato de vacaciones del {$periodo} con una observación. Corrígelo y vuelve a subirlo.",
            'aprobada' => "{$quien} firmó tu formato. Tus vacaciones del {$periodo} quedaron aprobadas.",
            'anulada' => "{$quien} anuló tus vacaciones del {$periodo}.",
            default => "Hay novedades en tus vacaciones del {$periodo}.",
        };
    }

    private function url(): string
    {
        return route('operaciones.vacaciones.show', $this->vacacion);
    }
}
