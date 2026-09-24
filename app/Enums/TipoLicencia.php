<?php

namespace App\Enums;

enum TipoLicencia: string
{
    case Perpetua    = 'perpetua';
    case Suscripcion = 'suscripcion';
    case Oem         = 'oem';
    case Volumen     = 'volumen';
    case Gratuita    = 'gratuita';

    public function etiqueta(): string
    {
        return match ($this) {
            self::Perpetua    => 'Perpetua',
            self::Suscripcion => 'Suscripción',
            self::Oem         => 'OEM',
            self::Volumen     => 'Volumen',
            self::Gratuita    => 'Gratuita',
        };
    }

    /** Las suscripciones siempre vencen; las demás pueden no tener fecha de vencimiento. */
    public function requiereVencimiento(): bool
    {
        return $this === self::Suscripcion;
    }

    /** Opciones para selects del front: [{ value, label }] */
    public static function opciones(): array
    {
        return array_map(fn (self $t) => ['value' => $t->value, 'label' => $t->etiqueta()], self::cases());
    }
}
