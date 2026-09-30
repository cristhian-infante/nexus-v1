<?php

namespace App\Http\Requests\Tickets;

use Illuminate\Foundation\Http\FormRequest;

class ReabrirTicketRequest extends FormRequest
{
    // El permiso se valida en TicketController (policy reabrir)
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'motivo' => ['required', 'string', 'min:5', 'max:2000'],
        ];
    }

    public function messages(): array
    {
        return [
            'motivo.required' => 'Cuéntanos qué sigue fallando: sin eso el técnico recibe el mismo ticket sin saber qué revisar.',
            'motivo.min' => 'Cuéntanos con un poco más de detalle qué sigue fallando.',
        ];
    }
}
