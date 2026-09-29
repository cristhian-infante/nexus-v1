<?php

namespace Database\Factories;

use App\Enums\GrupoTicket;
use App\Enums\PreguntaCategoria;
use App\Enums\PrioridadTicket;
use App\Models\TicketCategoria;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<TicketCategoria>
 */
class TicketCategoriaFactory extends Factory
{
    public function definition(): array
    {
        return [
            'nombre' => fake()->unique()->words(2, true),
            'descripcion' => fake()->sentence(),
            'grupo' => GrupoTicket::Soporte,
            'pregunta' => null,
            'prioridad_defecto' => PrioridadTicket::Media,
            'icono' => 'tag',
            'orden' => 50,
            'estado' => true,
        ];
    }

    /** Categoría del grupo SIGA y Apps (prefijo SA-). */
    public function apps(?PreguntaCategoria $pregunta = null): static
    {
        return $this->state(fn () => ['grupo' => GrupoTicket::Apps, 'pregunta' => $pregunta]);
    }
}
