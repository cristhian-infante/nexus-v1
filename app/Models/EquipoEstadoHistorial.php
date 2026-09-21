<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EquipoEstadoHistorial extends Model
{
    protected $table = 'equipo_estado_historial';

    public $timestamps = false;

    protected $fillable = [
        'equipo_id',
        'estado_anterior',
        'estado_nuevo',
        'motivo',
        'usuario_id',
        'fecha_cambio',
    ];

    protected $casts = [
        'fecha_cambio' => 'datetime',
    ];

    // ============ Relaciones ============

    public function equipo(): BelongsTo
    {
        return $this->belongsTo(Equipo::class);
    }

    public function usuario(): BelongsTo
    {
        return $this->belongsTo(User::class, 'usuario_id');
    }
}