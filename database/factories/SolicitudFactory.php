<?php

namespace Database\Factories;

use App\Enums\EstadoSolicitud;
use App\Models\Solicitud;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Solicitud>
 */
class SolicitudFactory extends Factory
{
    public function definition(): array
    {
        return [
            // El número lo pone Solicitud al crearse (siguiente correlativo)
            'solicitante_id' => User::factory(),
            'para_quien' => 'para_mi',
            'persona_nombre' => fake()->name(),
            'canal_notificacion' => 'teams',
            'estado' => EstadoSolicitud::PendGerencia,
        ];
    }

    public function aprobada(): static
    {
        return $this->state(fn () => ['estado' => EstadoSolicitud::Aprobada, 'aprobada_gerente_at' => now()]);
    }
}
