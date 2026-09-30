<?php

namespace App\Http\Requests\Solicitudes;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class AreaRequest extends FormRequest
{
    // El permiso se valida por middleware en AreaController
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $area = $this->route('area');

        return [
            'nombre' => ['required', 'string', 'max:150', Rule::unique('areas', 'nombre')->ignore($area)],
            'padre_id' => ['nullable', 'integer', Rule::exists('areas', 'id'), Rule::notIn(array_filter([$area?->id]))],
            'jefe_id' => ['nullable', 'integer', Rule::exists('users', 'id')->where('estado', true)],
            'gerente_id' => ['nullable', 'integer', Rule::exists('users', 'id')->where('estado', true)],
            'estado' => ['boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'nombre.required' => 'Escribe el nombre del área.',
            'nombre.unique' => 'Ya existe un área con ese nombre.',
            'padre_id.not_in' => 'Un área no puede ser su propia área padre.',
        ];
    }
}
