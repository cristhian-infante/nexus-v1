<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class TipoActivo extends Model
{
    use SoftDeletes;

    protected $table = 'tipo_activos';

    protected $fillable = [
        'abreviatura',
        'nombre',
        'descripcion',
        'estado',
        'creado_por',
        'actualizado_por',
        'eliminado_por'
    ];

    protected $casts = [
        'estado' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
    ];

    public function modelos(): HasMany { return $this->hasMany(Modelo::class); }
    public function equipos(): HasMany { return $this->hasMany(Equipo::class); }
    public function scopeActivos($query) { return $query->where('estado', true); }
    public function creador(): BelongsTo { return $this->belongsTo(User::class, 'creado_por'); }
    public function actualizador(): BelongsTo { return $this->belongsTo(User::class, 'actualizado_por'); }
    public function eliminador(): BelongsTo { return $this->belongsTo(User::class, 'eliminado_por'); }
}