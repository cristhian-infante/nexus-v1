<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Proveedor extends Model
{
    use SoftDeletes;

    protected $table = 'proveedores';

    protected $fillable = [
        'abreviatura',
        'razon_social',
        'ruc',
        'contacto',
        'telefono',
        'correo',
        'direccion',
        'estado',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    public function equipos()
    {
        return $this->hasMany(Equipo::class);
    }
}