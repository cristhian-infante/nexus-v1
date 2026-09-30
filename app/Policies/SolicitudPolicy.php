<?php

namespace App\Policies;

use App\Enums\EstadoSolicitud;
use App\Models\Solicitud;
use App\Models\User;

/**
 * Quién hace qué con una solicitud.
 *
 * - Quien la pidió la sigue y puede cancelarla mientras espera aprobación.
 * - Aprueba o rechaza solo quien toca ahora: el jefe en el primer nivel, el gerente en el segundo.
 *   Se decide por la solicitud, no por un rol: el jefe de un área no tiene por qué tener permisos
 *   en Nexus.
 * - TI (atender) la toma cuando está aprobada y la completa.
 */
class SolicitudPolicy
{
    public function create(User $user): bool
    {
        return $user->can('soporte.solicitudes.crear');
    }

    public function view(User $user, Solicitud $solicitud): bool
    {
        return in_array($user->id, [$solicitud->solicitante_id, $solicitud->jefe_id, $solicitud->gerente_id], true)
            || $user->can('soporte.solicitudes.ver-todas');
    }

    public function aprobar(User $user, Solicitud $solicitud): bool
    {
        return $solicitud->estado->esperaAprobacion() && $solicitud->aprobadorActualId() === $user->id;
    }

    public function cancelar(User $user, Solicitud $solicitud): bool
    {
        return $solicitud->solicitante_id === $user->id && $solicitud->estado->esperaAprobacion();
    }

    /** Tomar (o reasignar) una solicitud aprobada o en atención. */
    public function atender(User $user, Solicitud $solicitud): bool
    {
        return $user->can('soporte.solicitudes.atender')
            && in_array($solicitud->estado, [EstadoSolicitud::Aprobada, EstadoSolicitud::EnAtencion], true);
    }

    /** Completar: el técnico que la tiene, o cualquiera de TI si nadie la tomó. */
    public function completar(User $user, Solicitud $solicitud): bool
    {
        return $this->atender($user, $solicitud)
            && ($solicitud->atendido_por === null || $solicitud->atendido_por === $user->id);
    }
}
