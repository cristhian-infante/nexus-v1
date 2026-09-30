<?php

namespace App\Http\Requests\Tickets;

use App\Rules\TecnicoActivo;
use Illuminate\Foundation\Http\FormRequest;

class AsignarTicketRequest extends FormRequest
{
    // El permiso se valida en TicketController (policy asignar)
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            // Nulo = quitar la asignación
            'asignado_id' => ['present', 'nullable', 'integer', new TecnicoActivo],
        ];
    }
}
