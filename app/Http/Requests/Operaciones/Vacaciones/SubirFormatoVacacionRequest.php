<?php

namespace App\Http\Requests\Operaciones\Vacaciones;

use App\Models\Vacacion;
use Illuminate\Foundation\Http\FormRequest;

class SubirFormatoVacacionRequest extends FormRequest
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
            'formato' => ['required', 'file', 'mimes:'.implode(',', Vacacion::EXTENSIONES), 'max:'.Vacacion::MAX_KB],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'formato.required' => 'Elige tu formato de vacaciones.',
            'formato.mimes' => 'El formato debe ser un archivo de Excel (.xlsx o .xls).',
            'formato.max' => 'El formato no debe pasar de 10 MB.',
        ];
    }
}
