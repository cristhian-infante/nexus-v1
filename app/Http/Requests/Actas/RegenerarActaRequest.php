<?php

namespace App\Http\Requests\Actas;

use Illuminate\Foundation\Http\FormRequest;

class RegenerarActaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('regenerar', $this->route('acta'));
    }

    public function rules(): array
    {
        return [
            'observaciones_admin' => ['nullable', 'string', 'max:1000'],
            'checklist'           => ['nullable', 'array'],
            'checklist.*'         => ['boolean'],
            'motivo_devolucion'   => ['nullable', 'string', 'max:100'],
            'estado_fisico'       => ['nullable', 'in:BUENO,REGULAR,DAÑADO'],
            'accesorios'          => ['nullable', 'array'],
        ];
    }
}