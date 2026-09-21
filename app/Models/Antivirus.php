<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Models\User;

class Antivirus extends Model
{
    use SoftDeletes;

    protected $table = 'antivirus';
    
    protected $fillable = [
        'nombre',
        'version',
        'estado',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    protected $casts = [
        'estado' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
    ];

    public function equipos(): HasMany { return $this->hasMany(Equipo::class);}

    public function creador(): BelongsTo { return $this->belongsTo(User::class, 'creado_por');}

    public function actualizador(): BelongsTo { return $this->belongsTo(User::class, 'actualizado_por');}

    public function eliminador(): BelongsTo { return $this->belongsTo(User::class, 'eliminado_por');}

    public function getNombreCompletoAttribute(): string { return $this->version ? "{$this->nombre} {$this->version}" : $this->nombre; }

    public function scopeActivos($query) {
        return $query->where('estado', true);
    }
}