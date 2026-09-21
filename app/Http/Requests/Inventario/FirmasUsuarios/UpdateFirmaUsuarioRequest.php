<?php

namespace App\Http\Requests\Inventario\FirmasUsuarios;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateFirmaUsuarioRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        /** @var \App\Models\FirmaUsuario|null $firma */
        $firma = $this->route('firmaUsuario');

        return [
            'user_id' => [
                'required',
                'integer',
                'exists:users,id',
                Rule::unique('firmas_usuarios', 'user_id')
                    ->whereNull('deleted_at')
                    ->ignore($firma?->id),
            ],
            // En update la firma es opcional (si no se envía, se conserva la actual)
            'firma_base64' => [
                'nullable',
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
            'user_id.unique'          => 'Este usuario ya tiene una firma registrada.',
            'nombre_mostrar.required' => 'El nombre a mostrar es obligatorio.',
        ];
    }
}