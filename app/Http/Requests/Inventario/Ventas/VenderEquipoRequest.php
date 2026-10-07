<?php

namespace App\Http\Requests\Inventario\Ventas;

use App\Services\Inventario\Ventas\VentaService;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class VenderEquipoRequest extends FormRequest
{
    // El permiso se valida en el controlador (inventario.equipos.vender)
    public function authorize(): bool
    {
        return true;
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'persona_id' => ['required', 'integer', Rule::exists('personas', 'id')],
            'precio' => ['required', 'numeric', 'min:1', 'max:999999.99'],
            'cuotas' => ['required', 'integer', 'min:1', 'max:'.VentaService::MAX_CUOTAS],
            'mes_inicio' => ['required', 'date_format:Y-m'],
            'observaciones' => ['nullable', 'string', 'max:2000'],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'persona_id.required' => 'Busca y elige al colaborador que compra el equipo.',
            'precio.required' => 'Indica el precio de venta.',
            'precio.min' => 'El precio de venta debe ser mayor a cero.',
            'cuotas.max' => 'Se puede descontar en máximo '.VentaService::MAX_CUOTAS.' cuotas.',
            'mes_inicio.required' => 'Indica desde qué mes se descuenta.',
        ];
    }
}
