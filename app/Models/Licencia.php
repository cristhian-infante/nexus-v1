<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Licencia extends Model
{
    use SoftDeletes;

    protected $table = 'licencias';

    protected $fillable = [
        'software_id',
        'tipo_licencia',
        'clave',
        'cantidad_puestos',
        'proveedor',
        'numero_documento',
        'costo',
        'moneda',
        'fecha_adquisicion',
        'fecha_inicio',
        'fecha_vencimiento',
        'observaciones',
        'estado',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    protected $casts = [
        'cantidad_puestos'   => 'integer',
        'costo'              => 'decimal:2',
        'fecha_adquisicion'  => 'date',
        'fecha_inicio'       => 'date',
        'fecha_vencimiento'  => 'date',
        'estado'             => 'boolean',
    ];

    public function software() { return $this->belongsTo(Software::class); }
    public function creador() { return $this->belongsTo(User::class, 'creado_por'); }
    public function actualizador() { return $this->belongsTo(User::class, 'actualizado_por'); }
    public function eliminador() { return $this->belongsTo(User::class, 'eliminado_por'); }
    public function equipos() { return $this->belongsToMany(Equipo::class, 'equipo_software')->withPivot('licencia_id')->withTimestamps(); }
}