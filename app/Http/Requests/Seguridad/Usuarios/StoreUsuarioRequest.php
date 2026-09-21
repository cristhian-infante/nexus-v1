<?php

namespace App\Http\Requests\Seguridad\Usuarios;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Password;

class StoreUsuarioRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            // ========== USUARIO ==========
            'name'     => ['required', 'string', 'max:255'],
            'email'    => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'confirmed', Password::min(8)],
            'password_confirmation' => ['required', 'same:password'],
            'estado' => ['boolean'],
            'must_change_password'  => ['boolean'],
            'roles'    => ['array'],
            'roles.*'  => ['exists:roles,id'],

            // ========== PERSONA (opcional, se crea con el usuario) ==========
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

    public function messages(): array
    {
        return [
            'email.unique' => 'Ya existe un usuario con este correo.',
            'nombres.required' => 'El nombre de la persona es obligatorio.',
            'password.confirmed' => 'Las contraseñas no coinciden.',
            'password.min' => 'La contraseña debe tener al menos 8 caracteres.',
        ];
    }
}