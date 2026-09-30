<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Registro inmutable del recorrido de una solicitud. usuario_id nulo = lo hizo el sistema.
 *
 * @property string $accion
 * @property string|null $detalle
 */
class SolicitudHistorial extends Model
{
    public const UPDATED_AT = null;

    protected $table = 'solicitud_historial';

    protected $fillable = ['solicitud_id', 'usuario_id', 'accion', 'detalle'];

    public function usuario(): BelongsTo
    {
        return $this->belongsTo(User::class, 'usuario_id');
    }
}
