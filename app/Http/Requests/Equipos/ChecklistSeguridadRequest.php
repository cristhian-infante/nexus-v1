<?php

namespace App\Http\Requests\Equipos;

use Illuminate\Foundation\Http\FormRequest;

class ChecklistSeguridadRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'bloqueo_usb' => 'boolean',
            'controles_basc' => 'boolean',
            'onedrive' => 'boolean',
            'siga' => 'boolean',
            'disco_x' => 'boolean',
            'bartender' => 'boolean',
            'fecha_verificacion' => 'nullable|date',
            'verificado_por' => 'nullable|exists:users,id',
        ];
    }
}
