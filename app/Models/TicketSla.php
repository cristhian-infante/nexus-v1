<?php

namespace App\Models;

use App\Enums\PrioridadTicket;
use Illuminate\Database\Eloquent\Model;

/**
 * Tiempos máximos por prioridad, en horas corridas.
 *
 * @property int $id
 * @property PrioridadTicket $prioridad
 * @property int $horas_respuesta
 * @property int $horas_resolucion
 */
class TicketSla extends Model
{
    protected $table = 'ticket_slas';

    protected $fillable = ['prioridad', 'horas_respuesta', 'horas_resolucion'];

    protected function casts(): array
    {
        return [
            'prioridad' => PrioridadTicket::class,
            'horas_respuesta' => 'integer',
            'horas_resolucion' => 'integer',
        ];
    }

    public static function dePrioridad(PrioridadTicket $prioridad): ?self
    {
        return static::where('prioridad', $prioridad->value)->first();
    }
}
