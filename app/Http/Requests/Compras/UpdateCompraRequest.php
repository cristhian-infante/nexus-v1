<?php

namespace App\Http\Requests\Compras;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCompraRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'numero_compra' => [
                'required', 'string', 'max:255',
                Rule::unique('compras', 'numero_compra')->ignore($this->route('compra')->id),
            ],
            'fecha_compra'           => ['required', 'date'],
            'orden_compra'           => ['nullable', 'string', 'max:255'],
            'factura_numero'         => ['nullable', 'string', 'max:255'],
            'factura_fecha'          => ['nullable', 'date'],
            'proveedor'              => ['required', 'string', 'max:255'],
            'proveedor_contacto'     => ['nullable', 'string', 'max:255'],
            'proveedor_telefono'     => ['nullable', 'string', 'max:50'],
            'tipo_compra'            => ['required', 'in:DIRECTA,CONCURSO,LICITACION,ALQUILER'],
            'estado_compra'          => ['required', 'in:COTIZANDO,APROBADA,PENDIENTE_PAGO,PAGADA,RECIBIDA,CANCELADA'],
            'fecha_entrega_estimada' => ['nullable', 'date'],
            'fecha_entrega_real'     => ['nullable', 'date'],
            'moneda'                 => ['required', 'in:PEN,USD'],
            'subtotal'               => ['nullable', 'numeric'],
            'igv'                    => ['nullable', 'numeric'],
            'total'                  => ['nullable', 'numeric'],
            'tipo_cambio_id'         => ['nullable', 'exists:tipo_cambio,id'],
            'forma_pago'             => ['nullable', 'string', 'max:255'],
            'dias_credito'           => ['nullable', 'integer', 'min:0'],
            'condiciones_garantia'   => ['nullable', 'string'],
            'observaciones'          => ['nullable', 'string'],
            'documento'              => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:10240'],

            'items'                          => ['required', 'array', 'min:1'],
            'items.*.equipo_id'              => ['required', 'exists:equipos,id'],
            'items.*.empresa_id'             => ['required', 'exists:empresas,id'],
            'items.*.precio_compra_soles'    => ['nullable', 'numeric'],
            'items.*.precio_compra_dolares'  => ['nullable', 'numeric'],
            'items.*.precio_alquiler_soles'  => ['nullable', 'numeric'],
            'items.*.precio_alquiler_dolares'=> ['nullable', 'numeric'],
            'items.*.garantia_meses' => ['nullable', 'integer', 'min:0'],
            'items.*.observaciones'          => ['nullable', 'string'],
        ];
    }
}