<?php

namespace App\Http\Requests\Tickets;

use App\Enums\EstadoTicket;
use App\Enums\PrioridadTicket;
use App\Rules\TecnicoActivo;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class GestionarTicketRequest extends FormRequest
{
    // El permiso se valida en TicketController (policy gestionar)
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'estado' => ['sometimes', Rule::enum(EstadoTicket::class)],
            'prioridad' => ['sometimes', Rule::enum(PrioridadTicket::class)],
            'solucion' => ['nullable', 'string', 'max:10000'],
            'asignado_id' => ['sometimes', 'nullable', 'integer', new TecnicoActivo],
            'equipo_id' => ['sometimes', 'nullable', 'integer', Rule::exists('equipos', 'id')->whereNull('deleted_at')],
        ];
    }
}
