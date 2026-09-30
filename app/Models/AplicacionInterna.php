<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * Aplicación web o móvil desarrollada en la empresa. Su responsable es quien atiende sus tickets.
 *
 * @property int $id
 * @property string $nombre
 * @property string|null $descripcion
 * @property string $plataforma
 * @property int|null $responsable_id
 * @property int $orden
 * @property bool $estado
 */
class AplicacionInterna extends Model
{
    public const PLATAFORMAS = ['web', 'movil', 'ambas'];

    protected $table = 'aplicaciones_internas';

    protected $fillable = ['nombre', 'descripcion', 'plataforma', 'responsable_id', 'orden', 'estado'];

    protected function casts(): array
    {
        return [
            'orden' => 'integer',
            'estado' => 'boolean',
        ];
    }

    public function responsable(): BelongsTo
    {
        return $this->belongsTo(User::class, 'responsable_id');
    }

    public function tickets(): HasMany
    {
        return $this->hasMany(Ticket::class);
    }
}
