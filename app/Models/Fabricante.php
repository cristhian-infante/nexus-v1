<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use App\Models\User;

class Fabricante extends Model
{
    use SoftDeletes;

    protected $table = 'fabricantes';

    protected $fillable = [
        'nombre',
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

    //Relaciones
    public function modelos(): HasMany { return $this->hasMany(Modelo::class); }
    public function equipos(): HasMany { return $this->hasMany(Equipo::class); }
    public function tipoActivos(): BelongsToMany { return $this->belongsToMany(TipoActivo::class, 'fabricante_tipo_activo'); }
    
    //Scope
    public function scopeActivos($query) { return $query->where('estado', true); }

    //Usuarios
    public function creador(): BelongsTo { return $this->belongsTo(User::class, 'creado_por'); }
    public function actualizador(): BelongsTo { return $this->belongsTo(User::class, 'actualizado_por'); }
    public function eliminador(): BelongsTo { return $this->belongsTo(User::class, 'eliminado_por'); }
}