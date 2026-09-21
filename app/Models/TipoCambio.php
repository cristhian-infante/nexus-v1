<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class TipoCambio extends Model
{
    use SoftDeletes;

    protected $table = 'tipo_cambio';

    protected $fillable = ['fecha', 'compra', 'venta', 'estado'];

    protected $casts = [
        'fecha' => 'date',
        'compra' => 'decimal:4',
        'venta' => 'decimal:4',
        'estado' => 'boolean',
    ];
}