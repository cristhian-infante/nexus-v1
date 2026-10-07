<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Firma extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'firmas';

    protected $fillable = [
        'acta_id',
        'firmante_persona_id',
        'tipo_firma',
        'ruta_imagen_firma',
        'hash_snapshot',
        'ip_origen',
        'user_agent',
        'firmado_en',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    protected $casts = [
        'firmado_en' => 'datetime',
    ];

    // === Constantes ===
    public const TIPO_ENTREGA = 'ENTREGA';

    public const TIPO_DEVOLUCION = 'DEVOLUCION';

    public const TIPO_VENTA = 'VENTA';

    // ==========================================
    // RELACIONES
    // ==========================================

    /**
     * Acta a la que pertenece esta firma.
     */
    public function acta(): BelongsTo
    {
        return $this->belongsTo(Acta::class, 'acta_id');
    }

    /**
     * Persona que firmó.
     */
    public function firmante(): BelongsTo
    {
        return $this->belongsTo(Persona::class, 'firmante_persona_id');
    }
}
