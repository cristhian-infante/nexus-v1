<?php

namespace App\Http\Requests\Actas;

use Illuminate\Foundation\Http\FormRequest;

class RechazarActaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('rechazar', $this->route('acta'));
    }

    public function rules(): array
    {
        return [
            'motivo_rechazo' => [
                'required',
                'string',
                'min:10',
                'max:1000',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'motivo_rechazo.required' => 'Debes indicar el motivo del rechazo.',
            'motivo_rechazo.min'      => 'El motivo debe tener al menos 10 caracteres.',
            'motivo_rechazo.max'      => 'El motivo no puede superar los 1000 caracteres.',
        ];
    }
}