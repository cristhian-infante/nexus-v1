<?php

namespace App\Http\Requests\Actas;

use Illuminate\Foundation\Http\FormRequest;

class AprobarActaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('aprobar', $this->route('acta'));
    }

    public function rules(): array
    {
        return [
            'firma_base64' => [
                'required',
                'string',
                'regex:/^data:image\/(png|jpeg|jpg);base64,/',
            ],
            'observaciones_usuario' => [
                'nullable',
                'string',
                'max:1000',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'firma_base64.required' => 'Debes firmar el acta antes de aprobarla.',
            'firma_base64.regex'    => 'La firma no tiene un formato válido.',
            'observaciones_usuario.max' => 'Las observaciones no pueden superar los 1000 caracteres.',
        ];
    }
}