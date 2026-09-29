<?php

namespace App\Models;

use App\Enums\GrupoTicket;
use App\Enums\PreguntaCategoria;
use App\Enums\PrioridadTicket;
use Database\Factories\TicketCategoriaFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property int $id
 * @property string $nombre
 * @property string|null $descripcion
 * @property GrupoTicket $grupo
 * @property PreguntaCategoria|null $pregunta
 * @property PrioridadTicket $prioridad_defecto
 * @property string $icono
 * @property int $orden
 * @property bool $estado
 */
class TicketCategoria extends Model
{
    /** @use HasFactory<TicketCategoriaFactory> */
    use HasFactory;

    protected $table = 'ticket_categorias';

    protected $fillable = [
        'nombre',
        'descripcion',
        'grupo',
        'pregunta',
        'prioridad_defecto',
        'icono',
        'orden',
        'estado',
    ];

    protected function casts(): array
    {
        return [
            'grupo' => GrupoTicket::class,
            'pregunta' => PreguntaCategoria::class,
            'prioridad_defecto' => PrioridadTicket::class,
            'orden' => 'integer',
            'estado' => 'boolean',
        ];
    }

    public function tickets(): HasMany
    {
        return $this->hasMany(Ticket::class, 'categoria_id');
    }
}
