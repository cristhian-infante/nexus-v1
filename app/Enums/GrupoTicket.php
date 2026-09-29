<?php

namespace App\Enums;

/**
 * Familia del ticket: decide el prefijo del número y quién lo atiende.
 * Soporte técnico (TK-) lo atiende infraestructura; SIGA y Apps (SA-), desarrollo.
 */
enum GrupoTicket: string
{
    case Soporte = 'soporte';
    case Apps = 'apps';

    public function etiqueta(): string
    {
        return match ($this) {
            self::Soporte => 'Soporte técnico',
            self::Apps => 'SIGA y Apps',
        };
    }

    public function prefijo(): string
    {
        return match ($this) {
            self::Soporte => 'TK',
            self::Apps => 'SA',
        };
    }

    /** Opciones para selects del front: [{ value, label }] */
    public static function opciones(): array
    {
        return array_map(fn (self $g) => ['value' => $g->value, 'label' => $g->etiqueta()], self::cases());
    }
}
