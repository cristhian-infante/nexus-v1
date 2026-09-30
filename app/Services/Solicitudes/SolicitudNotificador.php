<?php

namespace App\Services\Solicitudes;

use App\Enums\EstadoSolicitud;
use App\Models\Solicitud;
use App\Models\User;
use App\Notifications\SolicitudNotificacion;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Notification;

/**
 * A quién avisar en cada paso de una solicitud (nunca a quien hizo el cambio):
 *
 * | Paso                 | A quién                                                  |
 * |----------------------|----------------------------------------------------------|
 * | enviada              | quien la pidió (acuse) y el aprobador de turno           |
 * | aprobó el jefe       | el gerente (por aprobar) y quien la pidió (avance)       |
 * | aprobada del todo    | quien la pidió y TI (nueva para atender)                 |
 * | rechazada            | quien la pidió                                           |
 * | en atención          | quien la pidió; y el técnico si se la asignó otro        |
 * | completada           | quien la pidió                                           |
 */
class SolicitudNotificador
{
    public function creada(Solicitud $solicitud): void
    {
        $solicitud->loadMissing(['solicitante', 'jefe', 'gerente']);
        $solicitante = $solicitud->solicitante;

        $this->avisar([$solicitante], $solicitud, 'enviada');

        if ($solicitud->estado === EstadoSolicitud::Aprobada) {
            $this->avisar($this->ti(), $solicitud, 'para_ti', excluir: $solicitante);

            return;
        }

        $aprobador = $solicitud->estado === EstadoSolicitud::PendJefe ? $solicitud->jefe : $solicitud->gerente;
        $this->avisar([$aprobador], $solicitud, 'por_aprobar', excluir: $solicitante);
    }

    public function aprobada(Solicitud $solicitud, User $actor): void
    {
        $solicitud->loadMissing(['solicitante', 'gerente']);

        if ($solicitud->estado === EstadoSolicitud::PendGerencia) {
            $this->avisar([$solicitud->gerente], $solicitud, 'por_aprobar', $actor->name, $actor);
            $this->avisar([$solicitud->solicitante], $solicitud, 'avance', $actor->name, $actor);

            return;
        }

        $this->avisar([$solicitud->solicitante], $solicitud, 'aprobada', $actor->name, $actor);
        $this->avisar($this->ti(), $solicitud, 'para_ti', $actor->name, $actor);
    }

    public function rechazada(Solicitud $solicitud, User $actor): void
    {
        $this->avisar([$solicitud->solicitante], $solicitud, 'rechazada', $actor->name, $actor);
    }

    public function enAtencion(Solicitud $solicitud, User $actor, User $tecnico): void
    {
        $this->avisar([$solicitud->solicitante], $solicitud, 'en_atencion', $tecnico->name, $actor);
        $this->avisar([$tecnico], $solicitud, 'asignada', $actor->name, $actor);
    }

    public function completada(Solicitud $solicitud, User $actor): void
    {
        $this->avisar([$solicitud->solicitante], $solicitud, 'completada', $actor->name, $actor);
    }

    // =========================================================

    /**
     * @param  iterable<User|null>  $destinatarios
     */
    private function avisar(iterable $destinatarios, Solicitud $solicitud, string $tipo, ?string $actor = null, ?User $excluir = null): void
    {
        $usuarios = collect($destinatarios)
            ->filter(fn (?User $u) => $u && $u->estado && $u->id !== $excluir?->id)
            ->unique('id')
            ->values();

        if ($usuarios->isNotEmpty()) {
            Notification::send($usuarios, new SolicitudNotificacion($solicitud, $tipo, $actor));
        }
    }

    /**
     * @return Collection<int, User>
     */
    private function ti(): Collection
    {
        return User::permission('soporte.solicitudes.atender')->where('estado', true)->get();
    }
}
