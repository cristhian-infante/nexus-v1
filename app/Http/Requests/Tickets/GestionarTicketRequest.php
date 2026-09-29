<?php

namespace App\Http\Requests\Tickets;

use App\Enums\EstadoTicket;
use App\Enums\PrioridadTicket;
use App\Models\User;
use Closure;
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
            'asignado_id' => ['sometimes', 'nullable', 'integer', $this->esTecnico()],
            'equipo_id' => ['sometimes', 'nullable', 'integer', Rule::exists('equipos', 'id')->whereNull('deleted_at')],
        ];
    }

    private function esTecnico(): Closure
    {
        return function (string $atributo, mixed $valor, Closure $fallar): void {
            $tecnico = User::where('estado', true)->find($valor);

            if (! $tecnico || ! $tecnico->can('soporte.tickets.atender')) {
                $fallar('Solo se puede asignar a un técnico activo de TI.');
            }
        };
    }
}
