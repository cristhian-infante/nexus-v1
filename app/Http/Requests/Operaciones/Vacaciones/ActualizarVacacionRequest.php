<?php

namespace App\Http\Requests\Operaciones\Vacaciones;

use Illuminate\Foundation\Http\FormRequest;

class ActualizarVacacionRequest extends FormRequest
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
        return ReglasFechasVacacion::reglas();
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return ReglasFechasVacacion::mensajes();
    }
}
