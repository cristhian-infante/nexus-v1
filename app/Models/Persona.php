<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Persona extends Model
{
    use SoftDeletes;

    protected $table = 'personas';

    protected $fillable = [
        'tipo_documento',
        'numero_documento',
        'nombres',
        'apellidos',
        'correo',
        'empresa_id',
        'sede_id',
        'cargo_id',
        'departamento',
        'ciudad',
        'pais',
        'estado',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    protected $casts = [
        'estado'     => 'boolean',   // 👈 AGREGADO
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
    ];

    // ACCESOR
    public function getNombreCompletoAttribute(): string 
    { 
        return trim("{$this->apellidos} {$this->nombres}"); 
    }

    // SCOPES
    public function scopeActivos($query) 
    { 
        return $query->where('estado', true);   // 👈 CAMBIO
    }
    
    public function scopePorEmpresa($query, $empresaId) 
    { 
        return $query->where('empresa_id', $empresaId); 
    }
    
    public function scopePorSede($query, $sedeId) 
    { 
        return $query->where('sede_id', $sedeId); 
    }

    // RELACIONES
    public function empresa(): BelongsTo 
    { 
        return $this->belongsTo(Empresa::class)->withTrashed(); 
    }
    
    public function sede(): BelongsTo 
    { 
        return $this->belongsTo(Sede::class)->withTrashed(); 
    }
    
    public function cargo(): BelongsTo 
    { 
        return $this->belongsTo(Cargo::class)->withTrashed(); 
    }
    
    public function asignaciones(): HasMany 
    { 
        return $this->hasMany(Asignacion::class); 
    }
    
    public function equiposActuales() 
    { 
        return $this->asignaciones()
            ->whereNull('fecha_devolucion')   // 👈 CAMBIO (antes: 'devuelto_en')
            ->with('equipo'); 
    }
    
    public function getEquiposActivosAttribute() 
    { 
        return $this->equiposActuales->pluck('equipo'); 
    }

    public function usuario(): BelongsTo 
    { 
        return $this->belongsTo(User::class, 'correo', 'email'); 
    }
}