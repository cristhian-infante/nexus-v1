<?php

namespace App\Http\Requests\Inventario\Asignaciones;

use Illuminate\Foundation\Http\FormRequest;

class DevolverAsignacionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'motivo_devolucion' => [
                'nullable',
                'string',
                'in:AVERIA,CESE,ACTUALIZACION,PRESTAMO,OTRO',
            ],
            'notas'                   => ['nullable', 'string'],
            'fecha_devolucion'        => ['nullable', 'date'],
            'estado_fisico'           => ['nullable', 'in:BUENO,REGULAR,DAÑADO'],
            'accesorios'              => ['nullable', 'array'],
            'evidencias'              => ['nullable', 'array', 'max:16'],
            'evidencias.*'            => ['file', 'image', 'mimes:jpeg,png,jpg', 'max:10240'],
            'evidencias_categorias'   => ['nullable', 'array', 'max:16'],
            'evidencias_categorias.*' => ['string', 'in:FRONTAL,TRASERA,LATERAL,TECLADO,PANTALLA,NUMERO_SERIE,DEFECTO,OTRO'],
            'evidencias_notas'        => ['nullable', 'array', 'max:16'],
            'evidencias_notas.*'      => ['nullable', 'string', 'max:500'],
        ];
    }

    public function messages(): array
    {
        return [
            'motivo_devolucion.in' => 'El motivo de devolución no es válido.',
        ];
    }
}