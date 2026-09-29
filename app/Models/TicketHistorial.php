<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Registro inmutable de un cambio en un ticket. usuario_id nulo = lo hizo el sistema.
 *
 * @property int $id
 * @property int $ticket_id
 * @property int|null $usuario_id
 * @property string $campo
 * @property string|null $valor_anterior
 * @property string|null $valor_nuevo
 */
class TicketHistorial extends Model
{
    public const UPDATED_AT = null;

    protected $table = 'ticket_historial';

    protected $fillable = ['ticket_id', 'usuario_id', 'campo', 'valor_anterior', 'valor_nuevo'];

    public function ticket(): BelongsTo
    {
        return $this->belongsTo(Ticket::class);
    }

    public function usuario(): BelongsTo
    {
        return $this->belongsTo(User::class, 'usuario_id');
    }
}
