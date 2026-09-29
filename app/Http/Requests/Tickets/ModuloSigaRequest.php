<?php

namespace App\Http\Requests\Tickets;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ModuloSigaRequest extends FormRequest
{
    // El permiso se valida por middleware en CatalogoController
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nombre' => ['required', 'string', 'max:100', Rule::unique('modulos_siga', 'nombre')->ignore($this->route('modulo'))],
            'estado' => ['boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'nombre.required' => 'Escribe el nombre del módulo.',
            'nombre.unique' => 'Ya existe un módulo con ese nombre.',
        ];
    }
}
