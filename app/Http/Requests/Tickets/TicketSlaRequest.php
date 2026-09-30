<?php

namespace App\Http\Requests\Tickets;

use App\Enums\PrioridadTicket;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class TicketSlaRequest extends FormRequest
{
    // El permiso se valida por middleware en CatalogoController
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'slas' => ['required', 'array'],
            'slas.*.prioridad' => ['required', 'distinct', Rule::enum(PrioridadTicket::class)],
            'slas.*.horas_respuesta' => ['required', 'integer', 'min:1', 'max:720'],
            // La resolución no puede vencer antes que la primera respuesta
            'slas.*.horas_resolucion' => ['required', 'integer', 'min:1', 'max:2160', 'gte:slas.*.horas_respuesta'],
        ];
    }

    public function messages(): array
    {
        return [
            'slas.*.horas_resolucion.gte' => 'La resolución no puede ser menor que la primera respuesta.',
            'slas.*.horas_respuesta.min' => 'Mínimo 1 hora.',
            'slas.*.horas_resolucion.min' => 'Mínimo 1 hora.',
        ];
    }
}
