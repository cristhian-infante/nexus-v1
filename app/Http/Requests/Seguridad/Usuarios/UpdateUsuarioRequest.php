<?php

namespace App\Http\Requests\Seguridad\Usuarios;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

class UpdateUsuarioRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $userId = $this->route('usuario')->id;

        return [
            // ========== USUARIO ==========
            'name'     => ['required', 'string', 'max:255'],
            'email'    => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($userId)],
            'password' => ['nullable', 'confirmed', Password::min(8)],
            'password_confirmation' => ['nullable', 'same:password', 'required_with:password'],
            'estado' => ['boolean'],
            'must_change_password'  => ['boolean'],
            'roles'    => ['array'],
            'roles.*'  => ['exists:roles,id'],

            // ========== PERSONA ==========
            'tipo_documento'   => ['nullable', 'string', 'max:20'],
            'numero_documento' => ['nullable', 'string', 'max:20'],
            'nombres'          => ['required', 'string', 'max:100'],
            'apellidos'        => ['nullable', 'string', 'max:100'],
            'empresa_id'       => ['nullable', 'exists:empresas,id'],
            'sede_id'          => ['nullable', 'exists:sedes,id'],
            'cargo_id'         => ['nullable', 'exists:cargos,id'],
            'departamento'     => ['nullable', 'string', 'max:100'],
            'ciudad'           => ['nullable', 'string', 'max:100'],
            'pais'             => ['nullable', 'string', 'max:100'],
        ];
    }
}