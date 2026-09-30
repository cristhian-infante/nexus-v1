<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

/**
 * Cobertura de un técnico para la asignación automática.
 *
 * - Sin zonas: cubre todas (p. ej. desarrollo, que atiende SIGA en cualquier sede).
 * - Categorías: explícitas; un técnico no recibe tickets de categorías que no atiende.
 *
 * @property int $id
 * @property int $user_id
 * @property bool $disponible
 */
class PerfilTecnico extends Model
{
    protected $table = 'perfiles_tecnico';

    protected $fillable = ['user_id', 'disponible'];

    protected function casts(): array
    {
        return ['disponible' => 'boolean'];
    }

    public function usuario(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function zonas(): BelongsToMany
    {
        return $this->belongsToMany(Zona::class, 'perfil_tecnico_zona');
    }

    public function categorias(): BelongsToMany
    {
        return $this->belongsToMany(TicketCategoria::class, 'perfil_tecnico_categoria', 'perfil_tecnico_id', 'categoria_id');
    }
}
