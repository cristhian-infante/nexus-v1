<?php

namespace Database\Factories;

use App\Enums\EstadoVacacion;
use App\Models\User;
use App\Models\Vacacion;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Vacacion>
 */
class VacacionFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $inicio = now()->addDays(fake()->numberBetween(10, 60))->startOfDay();
        $fin = $inicio->copy()->addDays(fake()->numberBetween(0, 14));

        return [
            'codigo' => Vacacion::codigoPara($inicio),
            'user_id' => User::factory(),
            'fecha_inicio' => $inicio,
            'fecha_fin' => $fin,
            'dias' => Vacacion::diasEntre($inicio, $fin),
            'estado' => EstadoVacacion::Creado,
            'creado_por' => User::factory(),
        ];
    }

    /** Del día $inicio al $fin (relativos a hoy, en días). */
    public function entre(int $inicio, int $fin): static
    {
        return $this->state(function () use ($inicio, $fin) {
            $desde = now()->startOfDay()->addDays($inicio);
            $hasta = now()->startOfDay()->addDays($fin);

            return [
                'codigo' => Vacacion::codigoPara($desde),
                'fecha_inicio' => $desde,
                'fecha_fin' => $hasta,
                'dias' => Vacacion::diasEntre($desde, $hasta),
            ];
        });
    }

    public function enEstado(EstadoVacacion $estado): static
    {
        return $this->state(fn () => ['estado' => $estado]);
    }

    /** Con el formato del colaborador ya subido (ruta ficticia). */
    public function conFormato(): static
    {
        return $this->state(fn () => [
            'estado' => EstadoVacacion::PorRevisar,
            'formato_ruta' => 'vacaciones/formato.xlsx',
            'formato_nombre' => 'formato.xlsx',
            'formato_subido_at' => now(),
        ]);
    }
}
