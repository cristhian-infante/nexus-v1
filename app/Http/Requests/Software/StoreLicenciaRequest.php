<?php

namespace App\Http\Requests\Software;

use App\Enums\TipoLicencia;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreLicenciaRequest extends FormRequest
{
    // Los permisos se validan por middleware en LicenciaController
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'software_id' => ['required', 'integer', Rule::exists('software', 'id')->whereNull('deleted_at')],
            'tipo_licencia' => ['required', Rule::enum(TipoLicencia::class)],
            'clave' => ['nullable', 'string', 'max:2000'],
            'cantidad_puestos' => ['required', 'integer', 'min:1', 'max:100000'],
            'proveedor' => ['nullable', 'string', 'max:150'],
            'numero_documento' => ['nullable', 'string', 'max:50'],
            // Solo http(s): se muestra en un iframe/enlace, así que nada de javascript: ni data:
            'documento_url' => ['nullable', 'url:http,https', 'max:2048'],
            'costo' => ['nullable', 'numeric', 'min:0', 'max:9999999999.99'],
            'moneda' => ['nullable', 'required_with:costo', Rule::in(['PEN', 'USD'])],
            'fecha_adquisicion' => ['nullable', 'date'],
            'fecha_inicio' => ['nullable', 'date'],
            'fecha_vencimiento' => [
                Rule::requiredIf(fn () => $this->input('tipo_licencia') === TipoLicencia::Suscripcion->value),
                'nullable',
                'date',
                'after_or_equal:fecha_inicio',
            ],
            'observaciones' => ['nullable', 'string', 'max:2000'],
            'estado' => ['nullable', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'software_id.required' => 'Selecciona el software de la licencia.',
            'software_id.exists' => 'El software seleccionado no existe o está en la papelera.',
            'tipo_licencia.required' => 'Selecciona el tipo de licencia.',
            'cantidad_puestos.min' => 'Debe tener al menos 1 puesto.',
            'moneda.required_with' => 'Indica la moneda del costo.',
            'documento_url.url' => 'Pega el enlace completo del archivo, empezando con https://',
            'fecha_vencimiento.required' => 'Las suscripciones deben tener fecha de vencimiento.',
            'fecha_vencimiento.after_or_equal' => 'El vencimiento no puede ser anterior a la fecha de inicio.',
        ];
    }
}
