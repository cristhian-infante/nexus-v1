<?php

namespace App\Enums;

/**
 * Qué se pregunta de más al elegir una categoría. Es un campo y no el nombre de la
 * categoría para que renombrarla no rompa el formulario.
 */
enum PreguntaCategoria: string
{
    case ModuloSiga = 'modulo_siga';
    case Aplicacion = 'aplicacion';

    public function etiqueta(): string
    {
        return match ($this) {
            self::ModuloSiga => 'Módulo de SIGA o actualización',
            self::Aplicacion => 'Aplicación interna',
        };
    }

    /** Opciones para selects del front: [{ value, label }] */
    public static function opciones(): array
    {
        return array_map(fn (self $p) => ['value' => $p->value, 'label' => $p->etiqueta()], self::cases());
    }
}
