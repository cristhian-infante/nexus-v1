<?php

namespace App\Enums;

/** Pedido de actualización de SIGA: se indica el entorno, que es la mitad del trabajo. */
enum ActualizacionSiga: string
{
    case Erp = 'erp';
    case Test = 'test';

    public function etiqueta(): string
    {
        return match ($this) {
            self::Erp => 'Actualizar SIGA ERP (producción)',
            self::Test => 'Actualizar SIGA TEST',
        };
    }

    /** Opciones para selects del front: [{ value, label }] */
    public static function opciones(): array
    {
        return array_map(fn (self $a) => ['value' => $a->value, 'label' => $a->etiqueta()], self::cases());
    }
}
