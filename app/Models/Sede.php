<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Sede extends Model
{
    use SoftDeletes;

    protected $fillable = ['nombre', 'ciudad', 'pais'];

    public function empresas()
    {
        return $this->belongsToMany(Empresa::class, 'empresas_sede');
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