<?php

namespace App\Http\Requests\Operaciones\Vacaciones;

use App\Models\User;
use App\Models\Vacacion;
use Closure;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class RegistrarVacacionRequest extends FormRequest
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
            'user_id' => [
                'required',
                'integer',
                Rule::exists('users', 'id')->where('estado', true)->whereNull('deleted_at'),
                function (string $atributo, mixed $valor, Closure $fail) {
                    if (! User::find($valor)?->can(Vacacion::PERMISO_COLABORADOR)) {
                        $fail('Solo se registran vacaciones del personal de TI.');
                    }
                },
            ],
            ...ReglasFechasVacacion::reglas(),
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'user_id.required' => 'Elige al colaborador.',
            'user_id.exists' => 'Elige un colaborador activo.',
            ...ReglasFechasVacacion::mensajes(),
        ];
    }
}
