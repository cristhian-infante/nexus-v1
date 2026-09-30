<?php

namespace App\Enums;

/**
 * Recorrido de una solicitud: jefe → gerente → TI.
 */
enum EstadoSolicitud: string
{
    case PendJefe = 'pend_jefe';
    case PendGerencia = 'pend_gerencia';
    case Aprobada = 'aprobada';
    case EnAtencion = 'en_atencion';
    case Completada = 'completada';
    case Rechazada = 'rechazada';
    case Cancelada = 'cancelada';

    public function etiqueta(): string
    {
        return match ($this) {
            self::PendJefe => 'Pendiente del jefe',
            self::PendGerencia => 'Pendiente de gerencia',
            self::Aprobada => 'Aprobada',
            self::EnAtencion => 'En atención (TI)',
            self::Completada => 'Completada',
            self::Rechazada => 'Rechazada',
            self::Cancelada => 'Cancelada',
        };
    }

    public function esperaAprobacion(): bool
    {
        return in_array($this, [self::PendJefe, self::PendGerencia], true);
    }

    /** Ya terminó su recorrido: no se aprueba, no se atiende. */
    public function estaCerrada(): bool
    {
        return in_array($this, [self::Completada, self::Rechazada, self::Cancelada], true);
    }

    /** Opciones para selects del front: [{ value, label }] */
    public static function opciones(): array
    {
        return array_map(fn (self $e) => ['value' => $e->value, 'label' => $e->etiqueta()], self::cases());
    }
}
