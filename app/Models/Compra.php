<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use App\Models\Empresa;
use App\Models\User;
use App\Models\TipoCambio;
use App\Models\CompraItem;
use App\Models\CompraDocumento;

class Compra extends Model
{
    use SoftDeletes;

    // Valores de tipo_compra (deben coincidir con TIPO_COMPRA_OPTIONS del front)
    public const TIPOS = ['COMPRA', 'ALQUILER'];

    protected $fillable = [
        'numero_documento',
        'tipo_compra',
        'fecha_compra',
        'proveedor',
        'proveedor_contacto',
        'proveedor_telefono',
        'moneda',
        'subtotal',
        'igv',
        'total',
        'tipo_cambio_id',
        'condiciones_garantia',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    protected $casts = [
        'fecha_compra' => 'date',
        'subtotal'     => 'decimal:2',
        'igv'          => 'decimal:2',
        'total'        => 'decimal:2',
    ];


    public function getRouteKeyName(): string
    {
        return 'numero_documento';
    }

    // ============ Relaciones ============

    public function items(): HasMany { return $this->hasMany(CompraItem::class); }
    public function tipoCambio(): BelongsTo { return $this->belongsTo(TipoCambio::class); }
    public function empresa(): BelongsTo { return $this->belongsTo(Empresa::class); }
    public function creadoPor() { return $this->belongsTo(User::class, 'creado_por'); }
    public function actualizadoPor() { return $this->belongsTo(User::class, 'actualizado_por'); }
    public function eliminadoPor() { return $this->belongsTo(User::class, 'eliminado_por'); }
    public function documentos(): HasMany { return $this->hasMany(CompraDocumento::class); }
}