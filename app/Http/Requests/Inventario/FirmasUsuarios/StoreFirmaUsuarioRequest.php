<?php

namespace App\Http\Requests\Inventario\FirmasUsuarios;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreFirmaUsuarioRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'user_id' => [
                'required',
                'integer',
                'exists:users,id',
                Rule::unique('firmas_usuarios', 'user_id')->whereNull('deleted_at'),
            ],
            'firma_base64' => [
                'required',
                'string',
                'regex:~^data:image/(png|jpeg|jpg);base64,~',
            ],
            'nombre_mostrar' => ['required', 'string', 'max:255'],
            'cargo'          => ['nullable', 'string', 'max:255'],
            'email_contacto' => ['nullable', 'email', 'max:255'],
            'notas'          => ['nullable', 'string', 'max:1000'],
            'activo'         => ['nullable', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'user_id.required'        => 'Debes seleccionar un usuario.',
            'user_id.exists'          => 'El usuario seleccionado no existe.',
            'user_id.unique'          => 'Este usuario ya tiene una firma registrada.',
            'firma_base64.required'   => 'Debes dibujar la firma.',
            'firma_base64.regex'      => 'La firma no tiene un formato válido.',
            'nombre_mostrar.required' => 'El nombre a mostrar es obligatorio.',
            'email_contacto.email'    => 'El correo de contacto no es válido.',
        ];
    }
}