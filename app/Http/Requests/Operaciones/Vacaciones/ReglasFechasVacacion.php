<?php

namespace App\Http\Requests\Operaciones\Vacaciones;

/** Fechas y observaciones: compartidas por el registro y la edición de vacaciones. */
class ReglasFechasVacacion
{
    /** Tope de días seguidos por registro (las vacaciones anuales son 30) */
    public const MAX_DIAS = 60;

    /**
     * @return array<string, mixed>
     */
    public static function reglas(): array
    {
        return [
            'fecha_inicio' => ['required', 'date'],
            'fecha_fin' => ['required', 'date', 'after_or_equal:fecha_inicio', 'before_or_equal:'.self::limite()],
            'observaciones' => ['nullable', 'string', 'max:500'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public static function mensajes(): array
    {
        return [
            'fecha_inicio.required' => 'Indica desde qué fecha.',
            'fecha_fin.required' => 'Indica hasta qué fecha.',
            'fecha_fin.after_or_equal' => 'La fecha de fin no puede ser antes de la de inicio.',
            'fecha_fin.before_or_equal' => 'Unas vacaciones no pueden pasar de '.self::MAX_DIAS.' días seguidos.',
        ];
    }

    /** fecha_inicio + MAX_DIAS - 1, o una fecha lejana si la de inicio no es válida */
    private static function limite(): string
    {
        $inicio = request()->date('fecha_inicio');

        return $inicio ? $inicio->addDays(self::MAX_DIAS - 1)->toDateString() : '9999-12-31';
    }
}
