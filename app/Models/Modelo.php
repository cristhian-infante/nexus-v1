<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Models\User;

class Modelo extends Model
{
    use SoftDeletes;

    protected $table = 'modelos';

    protected $fillable = [
        'tipo_activo_id',
        'fabricante_id',
        'nombre',
        'cpu',
        'ram_gb',
        'disco_duro_gb',
        'tipo_disco_duro',
        'ssd_gb',
        'gpu',
        'motherboard',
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

    // Relaciones
    public function tipoActivo(): BelongsTo { return $this->belongsTo(TipoActivo::class); }
    public function fabricante(): BelongsTo { return $this->belongsTo(Fabricante::class); }
    public function equipos(): HasMany { return $this->hasMany(Equipo::class); }

    // Accesores para especificaciones
    public function getNombreCompletoAttribute(): string { return "{$this->fabricante?->nombre} {$this->nombre}"; }

    // Scopes
    public function scopeActivos($query) { return $query->where('estado', true); }
    public function scopePorTipo($query, $tipoId) { return $query->where('tipo_activo_id', $tipoId); }
    public function scopePorFabricante($query, $fabricanteId) { return $query->where('fabricante_id', $fabricanteId); }
    public function creador() { return $this->belongsTo(User::class, 'creado_por'); }
    public function actualizador() { return $this->belongsTo(User::class, 'actualizado_por'); }
    public function eliminador() { return $this->belongsTo(User::class, 'eliminado_por'); }
}