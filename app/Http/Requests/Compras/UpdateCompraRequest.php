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
            'numero_documento' => [
                'required', 'string', 'max:255',
                Rule::unique('compras', 'numero_documento')->ignore($this->route('compra')->id),
            ],
            'fecha_compra'          => ['required', 'date'],
            'proveedor'             => ['required', 'string', 'max:255'],
            'proveedor_contacto'    => ['nullable', 'string', 'max:255'],
            'proveedor_telefono'    => ['nullable', 'string', 'max:50'],
            'tipo_compra'           => ['required', 'in:COMPRA,ALQUILER'],
            'moneda'                => ['required', 'in:PEN,USD'],
            'subtotal'              => ['nullable', 'numeric'],
            'igv'                   => ['nullable', 'numeric'],
            'tipo_cambio_id'        => ['nullable', 'exists:tipo_cambio,id'],
            'condiciones_garantia'  => ['nullable', 'string'],
            'documentos'            => ['nullable', 'array'],
            'documentos.*'          => ['nullable', 'url', 'max:2048'],

            'items'                           => ['required', 'array', 'min:1'],
            'items.*.equipo_id'               => ['required', 'exists:equipos,id'],
            'items.*.empresa_id'              => ['required', 'exists:empresas,id'],
            'items.*.precio_compra_soles'     => ['nullable', 'numeric'],
            'items.*.precio_compra_dolares'   => ['nullable', 'numeric'],
            'items.*.precio_alquiler_soles'   => ['nullable', 'numeric'],
            'items.*.precio_alquiler_dolares' => ['nullable', 'numeric'],
            'items.*.garantia_meses'          => ['nullable', 'integer', 'min:0'],
            'items.*.observaciones'           => ['nullable', 'string'],
        ];
    }
}