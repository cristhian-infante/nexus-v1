<?php

namespace App\Http\Requests\Seguridad\Roles;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateRoleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        // Gracias al route model binding ({role} en la ruta + Role $role en el
        // controlador), $this->route('role') ya es el modelo, no un id crudo.
        // Esto es justo lo que faltó en UpdateEquipoRequest y causó el bug
        // de "etiqueta ya registrada": ahí dependíamos de adivinar el nombre
        // del parámetro de la ruta.
        $role = $this->route('role');

        return [
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('roles', 'name')
                    ->where(fn ($q) => $q->where('guard_name', 'web'))
                    ->ignore($role?->id),
            ],
            'permissions' => 'nullable|array',
            'permissions.*' => 'integer|exists:permissions,id',
        ];
    }
}

