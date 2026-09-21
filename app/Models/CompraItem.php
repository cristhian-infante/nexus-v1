<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CompraItem extends Model
{
    protected $fillable = [
        'compra_id', 
        'equipo_id', 
        'empresa_id',
        'precio_compra_soles', 
        'precio_compra_dolares',
        'precio_alquiler_soles', 
        'precio_alquiler_dolares',
        'garantia_meses', 
        'observaciones',
        'creado_por',
        'actualizado_por',
    ];

    protected $casts = [
        'precio_compra_soles' => 'decimal:2',
        'precio_compra_dolares' => 'decimal:2',
        'precio_alquiler_soles' => 'decimal:2',
        'precio_alquiler_dolares' => 'decimal:2',
    ];

    public function compra(): BelongsTo
    {
        return $this->belongsTo(Compra::class);
    }

    public function equipo(): BelongsTo
    {
        return $this->belongsTo(Equipo::class);
    }

    public function empresa(): BelongsTo
    {
        return $this->belongsTo(Empresa::class);
    }
}