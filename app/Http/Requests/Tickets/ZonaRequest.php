<?php

namespace App\Http\Requests\Tickets;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ZonaRequest extends FormRequest
{
    // El permiso se valida por middleware en CatalogoController
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nombre' => ['required', 'string', 'max:50', Rule::unique('zonas', 'nombre')->ignore($this->route('zona'))],
        ];
    }

    public function messages(): array
    {
        return [
            'nombre.required' => 'Escribe el nombre de la zona.',
            'nombre.unique' => 'Ya existe una zona con ese nombre.',
        ];
    }
}
