<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * Zona de cobertura del soporte (Norte, Centro, Sur).
 *
 * @property int $id
 * @property string $nombre
 */
class Zona extends Model
{
    protected $table = 'zonas';

    protected $fillable = ['nombre'];

    public function sedes(): HasMany
    {
        return $this->hasMany(Sede::class);
    }

    public function tecnicos(): BelongsToMany
    {
        return $this->belongsToMany(PerfilTecnico::class, 'perfil_tecnico_zona');
    }
}
