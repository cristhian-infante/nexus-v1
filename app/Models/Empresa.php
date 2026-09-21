<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Empresa extends Model
{
    use SoftDeletes;

    protected $fillable = ['ruc', 'razon_social', 'abreviatura', 'es_matriz'];

    public function sedes()
    {
        return $this->belongsToMany(Sede::class, 'empresas_sede');
    }

    public function usuarios()
    {
        return $this->hasMany(Usuario::class);
    }

    public function equipos()
    {
        return $this->hasMany(Equipo::class);
    }
}