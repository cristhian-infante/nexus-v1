<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Compra extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'numero_compra', 'fecha_compra', 'orden_compra', 'factura_numero', 'factura_fecha',
        'proveedor', 'proveedor_contacto', 'proveedor_telefono',
        'tipo_compra', 'estado_compra', 'fecha_entrega_estimada', 'fecha_entrega_real',
        'moneda', 'subtotal', 'igv', 'total', 'tipo_cambio_id', 'forma_pago', 'dias_credito',
        'condiciones_garantia', 'observaciones',
        'documento_path', 'documento_nombre_original',
        'creado_por', 'actualizado_por', 'eliminado_por',
    ];

    protected $casts = [
        'fecha_compra'           => 'date',
        'factura_fecha'          => 'date',
        'fecha_entrega_estimada' => 'date',
        'fecha_entrega_real'     => 'date',
        'subtotal'               => 'decimal:2',
        'igv'                    => 'decimal:2',
        'total'                  => 'decimal:2',
    ];

    public const ESTADOS_ACTIVOS = ['COTIZANDO', 'APROBADA', 'PENDIENTE_PAGO', 'PAGADA', 'RECIBIDA'];

    public function getRouteKeyName(): string
    {
        return 'numero_compra';
    }

    // ============ Relaciones ============

    public function items(): HasMany
    {
        return $this->hasMany(CompraItem::class);
    }

    public function tipoCambio(): BelongsTo
    {
        return $this->belongsTo(TipoCambio::class);
    }

    // ============ Reglas de negocio ============

    public function esEliminable(): bool
    {
        return $this->estado_compra === 'CANCELADA';
    }

    public function creadoPor() { return $this->belongsTo(User::class, 'creado_por'); }
    public function actualizadoPor() { return $this->belongsTo(User::class, 'actualizado_por'); }
    public function eliminadoPor() { return $this->belongsTo(User::class, 'eliminado_por'); }
}