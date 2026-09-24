<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;


class Equipo_Software extends Model
{
    use SoftDeletes;

    protected $table = 'equipo_software';

    protected $fillable = [
        'equipo_id',
        'software_id',
        'licencia_id',
        'fecha_instalacion',
    ];

    protected $casts = [
        'fecha_instalacion' => 'date',
    ];

    public function equipo() { return $this->belongsTo(Equipo::class); }
    public function software() { return $this->belongsTo(Software::class); }
    public function licencia() { return $this->belongsTo(Licencia::class); }
}