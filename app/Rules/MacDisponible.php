<?php

namespace App\Rules;

use App\Services\Inventario\Equipos\RevisionMacService;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Translation\PotentiallyTranslatedString;

/**
 * La MAC tiene 12 hexadecimales (con o sin separadores) y ningún otro equipo la usa,
 * ni en WiFi ni en Ethernet.
 */
class MacDisponible implements ValidationRule
{
    public function __construct(private ?int $exceptoEquipoId = null) {}

    /**
     * @param  Closure(string, ?string=): PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if (! is_string($value) || ! RevisionMacService::esValida($value)) {
            $fail('La MAC debe tener 12 caracteres hexadecimales (AA:BB:CC:DD:EE:FF).');

            return;
        }

        $equipos = app(RevisionMacService::class)->equiposConMac($value, $this->exceptoEquipoId);

        if ($equipos !== []) {
            $fail('Esta MAC ya está registrada en '.implode(', ', $equipos).'.');
        }
    }
}
