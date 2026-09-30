<?php

namespace App\Enums;

enum EstadoTicket: string
{
    case Nuevo = 'nuevo';
    case EnProgreso = 'en_progreso';
    case EsperandoUsuario = 'esperando_usuario';
    case Resuelto = 'resuelto';
    case Cerrado = 'cerrado';

    public function etiqueta(): string
    {
        return match ($this) {
            self::Nuevo => 'Nuevo',
            self::EnProgreso => 'En progreso',
            self::EsperandoUsuario => 'Esperando usuario',
            self::Resuelto => 'Resuelto',
            self::Cerrado => 'Cerrado',
        };
    }

    /** Sigue en atención: aún no se resolvió. */
    public function esActivo(): bool
    {
        return in_array($this, self::activos(), true);
    }

    /** @return list<self> */
    public static function activos(): array
    {
        return [self::Nuevo, self::EnProgreso, self::EsperandoUsuario];
    }

    /** Opciones para selects del front: [{ value, label }] */
    public static function opciones(): array
    {
        return array_map(fn (self $e) => ['value' => $e->value, 'label' => $e->etiqueta()], self::cases());
    }
}
