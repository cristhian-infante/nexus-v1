<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use App\Models\User;

class SistemaOperativo extends Model
{
    use SoftDeletes;

    protected $table = 'sistemas_operativos';

    protected $fillable = [
        'nombre_mostrar',
        'nombre',
        'version',
        'descripcion',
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

    //RELACIONES
    public function equipos(): HasMany { return $this->hasMany(Equipo::class); }
    public function creador(): BelongsTo { return $this->belongsTo(User::class, 'creado_por'); }
    public function actualizador(): BelongsTo { return $this->belongsTo(User::class, 'actualizado_por'); }
    public function eliminador(): BelongsTo { return $this->belongsTo(User::class, 'eliminado_por'); }
    
    //GETTERS
    public function getNombreCompletoAttribute(): string { return $this->version ? "{$this->nombre} {$this->version}" : $this->nombre; }

    //SCOPES
    public function scopeActivos($query) { return $query->where('estado', true); }
}