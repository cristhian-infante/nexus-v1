<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Traits\HasAudit;

class Cargo extends Model
{
    use SoftDeletes, HasAudit;

    protected $fillable = [
        'nombre',
        'descripcion',
        'estado',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    public function personas() 
    { 
        return $this->hasMany(Persona::class); 
    }
}