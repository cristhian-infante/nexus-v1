<?php

namespace App\Rules;

use App\Models\User;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Translation\PotentiallyTranslatedString;

/**
 * El usuario existe, está activo y tiene el permiso de atender (tickets por defecto, o el que se
 * indique, p. ej. soporte.solicitudes.atender).
 */
class TecnicoActivo implements ValidationRule
{
    public function __construct(
        private string $mensaje = 'Solo se puede asignar a un técnico activo de TI.',
        private string $permiso = 'soporte.tickets.atender',
    ) {}

    /**
     * @param  Closure(string, ?string=): PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        $tecnico = User::where('estado', true)->find($value);

        if (! $tecnico || ! $tecnico->can($this->permiso)) {
            $fail($this->mensaje);
        }
    }
}
