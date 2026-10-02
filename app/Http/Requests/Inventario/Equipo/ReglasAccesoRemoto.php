<?php

namespace App\Http\Requests\Inventario\Equipo;

use App\Models\Equipo;
use Illuminate\Validation\Rule;

/**
 * Herramientas de soporte remoto del equipo, cada una con su código: [{herramienta, codigo}].
 * Compartidas por StoreEquipoRequest y UpdateEquipoRequest.
 */
trait ReglasAccesoRemoto
{
    /** @return array<string, mixed> */
    protected function reglasAccesoRemoto(): array
    {
        return [
            'accesos_remotos' => ['nullable', 'array', 'max:'.count(Equipo::HERRAMIENTAS_REMOTAS)],
            'accesos_remotos.*.herramienta' => ['required', 'distinct', Rule::in(array_keys(Equipo::HERRAMIENTAS_REMOTAS))],
            'accesos_remotos.*.codigo' => ['required', 'string', 'max:255'],
        ];
    }

    /** @return array<string, string> */
    protected function mensajesAccesoRemoto(): array
    {
        return [
            'accesos_remotos.*.herramienta.distinct' => 'Elegiste la misma herramienta remota dos veces.',
            'accesos_remotos.*.herramienta.in' => 'Elige una herramienta remota de la lista.',
            'accesos_remotos.*.codigo.required' => 'Escribe el código de cada herramienta remota que elegiste.',
        ];
    }
}
