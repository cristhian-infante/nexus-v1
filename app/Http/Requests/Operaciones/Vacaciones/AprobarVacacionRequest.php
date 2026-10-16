<?php

namespace App\Http\Requests\Operaciones\Vacaciones;

use App\Models\Vacacion;
use Illuminate\Foundation\Http\FormRequest;

/** Sin archivo, se pega la firma registrada de quien aprueba; con archivo, se guarda ese Excel firmado. */
class AprobarVacacionRequest extends FormRequest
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
            'firmado' => ['nullable', 'file', 'mimes:xlsx', 'max:'.Vacacion::MAX_KB],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'firmado.mimes' => 'El formato firmado debe ser un archivo .xlsx.',
            'firmado.max' => 'El formato firmado no debe pasar de 10 MB.',
        ];
    }
}
