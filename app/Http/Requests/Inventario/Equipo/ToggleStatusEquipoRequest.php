<?php

namespace App\Http\Requests\Inventario\Equipo;

use App\Models\Equipo;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ToggleStatusEquipoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'estado' => ['required', 'string', Rule::in(Equipo::ESTADOS)],
            'motivo' => [
                'nullable',
                'string',
                'max:500',
                Rule::requiredIf(fn () => in_array(
                    $this->input('estado'),
                    ['RESERVADO', 'INOPERATIVO', 'INACTIVO', 'EN_MANTENIMIENTO', 'EN_REPARACION']
                )),
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'motivo.required' => 'El motivo es obligatorio para este estado.',
        ];
    }
}