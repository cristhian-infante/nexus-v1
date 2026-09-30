<?php

namespace App\Http\Requests\Tickets;

use App\Enums\GrupoTicket;
use App\Enums\PreguntaCategoria;
use App\Enums\PrioridadTicket;
use App\Models\TicketCategoria;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class TicketCategoriaRequest extends FormRequest
{
    // El permiso se valida por middleware en CatalogoController
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nombre' => ['required', 'string', 'max:100', Rule::unique('ticket_categorias', 'nombre')->ignore($this->route('categoria'))],
            'descripcion' => ['nullable', 'string', 'max:255'],
            'grupo' => ['required', Rule::enum(GrupoTicket::class)],
            'pregunta' => ['nullable', Rule::enum(PreguntaCategoria::class)],
            'prioridad_defecto' => ['required', Rule::enum(PrioridadTicket::class)],
            'icono' => ['required', Rule::in(TicketCategoria::ICONOS)],
            'orden' => ['required', 'integer', 'min:0', 'max:999'],
            'estado' => ['boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'nombre.required' => 'Escribe el nombre de la categoría.',
            'nombre.unique' => 'Ya existe una categoría con ese nombre.',
        ];
    }
}
