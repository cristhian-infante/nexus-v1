<?php

namespace Database\Factories;

use App\Enums\EstadoTicket;
use App\Enums\GrupoTicket;
use App\Enums\PrioridadTicket;
use App\Models\Ticket;
use App\Models\TicketCategoria;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Ticket>
 */
class TicketFactory extends Factory
{
    public function definition(): array
    {
        return [
            // El número lo pone Ticket al crearse (correlativo siguiente del grupo)
            'grupo' => GrupoTicket::Soporte,
            'titulo' => fake()->sentence(4),
            'descripcion' => fake()->paragraph(),
            'estado' => EstadoTicket::Nuevo,
            'prioridad' => PrioridadTicket::Media,
            'categoria_id' => TicketCategoria::factory(),
            'creador_id' => User::factory(),
        ];
    }

    public function asignadoA(User $tecnico): static
    {
        return $this->state(fn () => ['asignado_id' => $tecnico->id, 'estado' => EstadoTicket::EnProgreso]);
    }

    public function resuelto(): static
    {
        return $this->state(fn () => [
            'estado' => EstadoTicket::Resuelto,
            'solucion' => 'Se reinstaló el controlador.',
            'resuelto_at' => now(),
        ]);
    }

    public function cerrado(): static
    {
        return $this->resuelto()->state(fn () => ['estado' => EstadoTicket::Cerrado, 'cerrado_at' => now()]);
    }
}
