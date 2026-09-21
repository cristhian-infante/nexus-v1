<?php

namespace App\Http\Requests\Inventario\Asignaciones;

use Illuminate\Foundation\Http\FormRequest;

class AsignarEquipoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'equipo_id'                  => ['required', 'exists:equipos,id'],
            'persona_id'                 => ['required', 'exists:personas,id'],
            'fecha_asignacion'           => ['required', 'date'],
            'fecha_devolucion'           => ['nullable', 'date', 'after_or_equal:fecha_asignacion'],
            'fecha_devolucion_estimada'  => ['nullable', 'date', 'after_or_equal:fecha_asignacion'],
            'tipo_asignacion'            => ['nullable', 'string', 'in:CAMBIO_EQUIPO,PRESTAMO_TEMPORAL,ASIGNACION_DIRECTA'],
            'nombre_pc'                  => ['nullable', 'string', 'max:255'],
            'nombre_usuario_pc'          => ['nullable', 'string', 'max:255'],
            'observaciones'              => ['nullable', 'string', 'max:1000'],
            'precio_reposicion'          => ['nullable', 'numeric', 'min:0', 'max:999999.99'],
            'moneda_reposicion'          => ['nullable', 'in:PEN,USD'],
            'confirmar_doble_asignacion' => ['nullable', 'boolean'],
            'evidencias'                 => ['nullable', 'array', 'max:16'],
            'evidencias.*'               => ['file', 'image', 'mimes:jpeg,png,jpg', 'max:8192'],
            'evidencias_categorias'      => ['nullable', 'array', 'max:16'],
            'evidencias_categorias.*'    => ['string', 'in:FRONTAL,TRASERA,LATERAL,TECLADO,PANTALLA,NUMERO_SERIE,DEFECTO,OTRO'],
            'evidencias_notas'           => ['nullable', 'array', 'max:16'],
            'evidencias_notas.*'         => ['nullable', 'string', 'max:500'],
            'checklist'                  => ['nullable', 'array'],
            'checklist.usuario_admin'    => ['boolean'],
            'checklist.vpn'              => ['boolean'],
            'checklist.office'           => ['boolean'],
            'checklist.siga'             => ['boolean'],
            'checklist.antivirus'        => ['boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'equipo_id.required'    => 'Debes seleccionar un equipo.',
            'equipo_id.exists'      => 'El equipo seleccionado no existe.',
            'persona_id.required'   => 'Debes seleccionar una persona.',
            'persona_id.exists'     => 'La persona seleccionada no existe.',
            'fecha_asignacion.required' => 'La fecha de asignación es obligatoria.',
            'evidencias.*.max'      => 'Cada imagen no debe superar los 8 MB.',
            'evidencias.*.image'    => 'Solo se permiten imágenes.',
        ];
    }
}