<?php

namespace App\Rules;

use App\Models\User;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Translation\PotentiallyTranslatedString;

/**
 * El usuario existe, está activo y puede atender tickets (permiso soporte.tickets.atender).
 * Se usa para asignar tickets y para el responsable de una aplicación interna.
 */
class TecnicoActivo implements ValidationRule
{
    public function __construct(
        private string $mensaje = 'Solo se puede asignar a un técnico activo de TI.',
    ) {}

    /**
     * @param  Closure(string, ?string=): PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        $tecnico = User::where('estado', true)->find($value);

        if (! $tecnico || ! $tecnico->can('soporte.tickets.atender')) {
            $fail($this->mensaje);
        }
    }
}
