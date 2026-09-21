<?php

namespace App\Http\Requests\Inventario\Equipo;

use Illuminate\Foundation\Http\FormRequest;

class UpdateChecklistSeguridadRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'bloqueo_usb'    => 'boolean',
            'controles_basc' => 'boolean',
            'onedrive'       => 'boolean',
            'siga'           => 'boolean',
            'disco_x'        => 'boolean',
            'bartender'      => 'boolean',
        ];
    }
}