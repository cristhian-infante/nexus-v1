<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property int $id
 * @property int $ticket_id
 * @property int $autor_id
 * @property string|null $cuerpo
 * @property bool $es_interno
 */
class TicketComentario extends Model
{
    protected $table = 'ticket_comentarios';

    protected $fillable = ['ticket_id', 'autor_id', 'cuerpo', 'es_interno'];

    protected function casts(): array
    {
        return ['es_interno' => 'boolean'];
    }

    public function ticket(): BelongsTo
    {
        return $this->belongsTo(Ticket::class);
    }

    public function autor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'autor_id');
    }

    public function adjuntos(): HasMany
    {
        return $this->hasMany(TicketAdjunto::class, 'comentario_id');
    }
}
