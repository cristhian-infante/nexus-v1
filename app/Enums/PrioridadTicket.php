<?php

namespace App\Enums;

enum PrioridadTicket: string
{
    case Baja = 'baja';
    case Media = 'media';
    case Alta = 'alta';
    case Critica = 'critica';

    public function etiqueta(): string
    {
        return match ($this) {
            self::Baja => 'Baja',
            self::Media => 'Media',
            self::Alta => 'Alta',
            self::Critica => 'Crítica',
        };
    }

    /** Opciones para selects del front: [{ value, label }] */
    public static function opciones(): array
    {
        return array_map(fn (self $p) => ['value' => $p->value, 'label' => $p->etiqueta()], self::cases());
    }
}
