<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Enums\TipoSoftware;

class Software extends Model
{
    use SoftDeletes;

    protected $table = 'software';

    public const ARQUITECTURAS = ['x64', 'x86', 'arm64'];

    protected $fillable = [
        'tipo',                    // string
        'nombre',                  // string
        'nombre_mostrar',          // string nullable
        'version',                 // string (empezará vacío '' en lugar de null)
        'fabricante',              // string nullable
        'arquitectura',            // string nullable
        'descripcion',             // text nullable
        'requiere_licencia',       // boolean
        'estado',                  // boolean
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];


    protected $casts = [
        'tipo' => TipoSoftware::class,
        'requiere_licencia' => 'boolean',
        'estado'            => 'boolean',
    ];

    public function creador() { return $this->belongsTo(User::class, 'creado_por'); }
    public function actualizador() { return $this->belongsTo(User::class, 'actualizado_por'); }
    public function eliminador() { return $this->belongsTo(User::class, 'eliminado_por'); }

    // "Microsoft Windows 11 Pro": usa nombre_mostrar si existe, si no nombre + versión
    public function getNombreCompletoAttribute(): string
    {
        return $this->nombre_mostrar ?: trim("{$this->nombre} {$this->version}");
    }

    public function licencias() { return $this->hasMany(Licencia::class); }
    public function equipos() { return $this->belongsToMany(Equipo::class, 'equipo_software')->withPivot('licencia_id')->withTimestamps(); }
}