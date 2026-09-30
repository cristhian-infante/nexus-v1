<?php

namespace App\Http\Requests\Inventario\Equipo;

use App\Enums\TipoSoftware;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Exists;

/**
 * Reglas del software instalado en un equipo (tabla equipo_software).
 * Compartidas por StoreEquipoRequest y UpdateEquipoRequest.
 */
trait ReglasSoftwareEquipo
{
    protected function reglasSoftware(): array
    {
        return [
            // Siempre se envía el estado completo: lo que no llegue se desinstala del equipo
            'sistema_operativo_id' => ['required', 'integer', $this->existeSoftware(TipoSoftware::SistemaOperativo)],
            'antivirus_id' => ['nullable', 'integer', $this->existeSoftware(TipoSoftware::Aplicacion)->where('es_antivirus', true)],
            'aplicaciones' => ['nullable', 'array'],
            'aplicaciones.*' => ['integer', 'distinct', $this->existeSoftware(TipoSoftware::Aplicacion)->where('es_antivirus', false)],
        ];
    }

    protected function mensajesSoftware(): array
    {
        return [
            'sistema_operativo_id.required' => 'Selecciona el sistema operativo del equipo.',
            'sistema_operativo_id.exists' => 'El sistema operativo seleccionado no existe o no es un sistema operativo.',
            'antivirus_id.exists' => 'El antivirus seleccionado no existe o no está marcado como antivirus.',
            'aplicaciones.*.exists' => 'Una de las aplicaciones seleccionadas no existe o es un antivirus (va en su propio campo).',
            'aplicaciones.*.distinct' => 'Hay aplicaciones repetidas.',
        ];
    }

    /**
     * El id debe existir en software, ser del tipo indicado y no estar en la papelera.
     * Así no se puede enviar una aplicación en el campo de sistema operativo.
     */
    private function existeSoftware(TipoSoftware $tipo): Exists
    {
        return Rule::exists('software', 'id')
            ->where('tipo', $tipo->value)
            ->whereNull('deleted_at');
    }
}
