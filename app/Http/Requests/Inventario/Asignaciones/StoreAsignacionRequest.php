<?php

namespace App\Http\Requests\Inventario\Asignaciones;

use Illuminate\Foundation\Http\FormRequest;

class StoreAsignacionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'equipo_id'         => ['required', 'exists:equipos,id'],
            'persona_id'        => ['required', 'exists:personas,id'],
            'motivo'            => ['nullable', 'string', 'max:255'],
            'notas'             => ['nullable', 'string'],
            'fecha_asignacion'  => ['nullable', 'date'],
            'precio_reposicion' => ['nullable', 'numeric', 'min:0', 'max:999999.99'],
            'moneda_reposicion' => ['nullable', 'in:PEN,USD'],
            'evidencias'        => ['nullable', 'array', 'max:10'],
            'evidencias.*'      => ['file', 'image', 'max:10240'],
        ];
    }
}