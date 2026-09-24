<?php

namespace App\Http\Requests\Software;

use App\Enums\TipoSoftware;
use App\Models\Software;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreSoftwareRequest extends FormRequest
{
    // La autorización por tipo se hace en SoftwareController::autorizar()
    public function authorize(): bool
    {
        return true;
    }

    /**
     * El tipo viene de la URL (/software/{tipo}), nunca del body,
     * así no se puede crear un antivirus desde la pantalla de aplicaciones.
     */
    public function tipo(): TipoSoftware
    {
        return TipoSoftware::fromSlug($this->route('tipo'));
    }

    /**
     * ID a ignorar en la regla unique (solo en update).
     */
    protected function idIgnorado(): ?int
    {
        return null;
    }

    protected function prepareForValidation(): void
    {
        // ConvertEmptyStringsToNull convierte '' en null; en BD la versión es '' (ver índice único)
        $this->merge([
            'version' => $this->input('version') ?? '',
        ]);
    }

    public function rules(): array
    {
        return [
            'nombre' => [
                'required',
                'string',
                'max:100',
                // Sin whereNull('deleted_at'): el índice único de BD también incluye la papelera
                Rule::unique('software', 'nombre')
                    ->where('tipo', $this->tipo()->value)
                    ->where('version', $this->input('version'))
                    ->where('arquitectura', $this->input('arquitectura'))
                    ->ignore($this->idIgnorado()),
            ],
            'nombre_mostrar'    => ['nullable', 'string', 'max:150'],
            'version'           => ['string', 'max:50'],
            'fabricante'        => ['nullable', 'string', 'max:100'],
            'arquitectura'      => ['nullable', Rule::in(Software::ARQUITECTURAS)],
            'descripcion'       => ['nullable', 'string', 'max:2000'],
            'requiere_licencia' => ['nullable', 'boolean'],
            'estado'            => ['nullable', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'nombre.required'  => 'El nombre es obligatorio.',
            'nombre.max'       => 'El nombre no puede superar los 100 caracteres.',
            'nombre.unique'    => 'Ya existe un registro con el mismo nombre, versión y arquitectura (revisa también la papelera).',
            'version.max'      => 'La versión no puede superar los 50 caracteres.',
            'arquitectura.in'  => 'La arquitectura debe ser: ' . implode(', ', Software::ARQUITECTURAS) . '.',
        ];
    }
}
