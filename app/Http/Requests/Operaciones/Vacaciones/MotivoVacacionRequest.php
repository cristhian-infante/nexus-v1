<?php

namespace App\Http\Requests\Operaciones\Vacaciones;

use Illuminate\Foundation\Http\FormRequest;

/** Observación al devolver el formato, o motivo de la anulación. */
class MotivoVacacionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Lo valida VacacionPolicy en el controlador
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'motivo' => ['required', 'string', 'max:1000'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return ['motivo.required' => 'Escribe el motivo.'];
    }
}
