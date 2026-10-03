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
            // Avería: de quién fue la falla; si fue error del usuario, cuánto cuesta repararla
            'causa_averia' => ['nullable', 'required_if:motivo_devolucion,AVERIA', 'in:FALLA_EQUIPO,ERROR_USUARIO'],
            'costo_reparacion' => ['nullable', 'required_if:causa_averia,ERROR_USUARIO', 'numeric', 'min:0', 'max:99999999.99'],
            'moneda_reparacion' => ['nullable', 'required_with:costo_reparacion', 'in:PEN,USD'],
            'notas' => ['nullable', 'string'],
            'fecha_devolucion' => ['nullable', 'date'],
            'estado_fisico' => ['nullable', 'in:BUENO,REGULAR,DAÑADO'],
            'accesorios' => ['nullable', 'array'],
            'evidencias' => ['nullable', 'array', 'max:16'],
            'evidencias.*' => ['file', 'image', 'mimes:jpeg,png,jpg', 'max:10240'],
            'evidencias_categorias' => ['nullable', 'array', 'max:16'],
            'evidencias_categorias.*' => ['string', 'in:FRONTAL,TRASERA,LATERAL,TECLADO,PANTALLA,NUMERO_SERIE,DEFECTO,OTRO'],
            'evidencias_notas' => ['nullable', 'array', 'max:16'],
            'evidencias_notas.*' => ['nullable', 'string', 'max:500'],
        ];
    }

    public function messages(): array
    {
        return [
            'motivo_devolucion.in' => 'El motivo de devolución no es válido.',
            'causa_averia.required_if' => 'Indica si la avería fue por falla del equipo o por error del usuario.',
            'costo_reparacion.required_if' => 'Si la avería fue por error del usuario, indica el precio de reparación.',
            'costo_reparacion.numeric' => 'El precio de reparación debe ser un número.',
        ];
    }
}
