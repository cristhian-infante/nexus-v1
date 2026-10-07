<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Acta extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'actas';

    protected $fillable = [
        'asignacion_id',
        'tipo_documento',
        'codigo_documento',
        'version',
        'estado_aprobacion',
        'snapshot_datos',
        'checklist_configuracion',
        'observaciones_admin',
        'observaciones_usuario',
        'motivo_rechazo',
        'rechazado_por',
        'fecha_rechazo',
        'motivo_devolucion',
        'estado_fisico_equipo',
        'accesorios_devueltos',
        'causa_averia',
        'costo_reparacion',
        'moneda_reparacion',
        'precio_venta',
        'moneda_venta',
        'cronograma_venta',
        'aprobado_por',
        'fecha_aprobacion',
        'hash_documento',
        'url_pdf',
        'acta_anterior_id',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    protected $casts = [
        'snapshot_datos' => 'array',
        'checklist_configuracion' => 'array',
        'accesorios_devueltos' => 'array',
        'costo_reparacion' => 'decimal:2',
        'precio_venta' => 'decimal:2',
        'cronograma_venta' => 'array',
        'fecha_rechazo' => 'datetime',
        'fecha_aprobacion' => 'datetime',
        'version' => 'integer',
    ];

    // === Constantes para evitar errores de tipeo ===
    /** Causa de una devolución por avería */
    public const CAUSAS_AVERIA = [
        'FALLA_EQUIPO' => 'Falla del equipo',
        'ERROR_USUARIO' => 'Error del usuario',
    ];

    public const TIPO_ENTREGA = 'ENTREGA';

    public const TIPO_DEVOLUCION = 'DEVOLUCION';

    /** Venta del equipo a un colaborador (formato OSFC-TI-FT-06) */
    public const TIPO_VENTA = 'VENTA';

    public const ESTADO_PENDIENTE = 'PENDIENTE';

    public const ESTADO_APROBADO = 'APROBADO';

    public const ESTADO_RECHAZADO = 'RECHAZADO';

    // ==========================================
    // RELACIONES
    // ==========================================

    /**
     * Asignación a la que pertenece esta acta.
     */
    public function asignacion(): BelongsTo
    {
        return $this->belongsTo(Asignacion::class, 'asignacion_id');
    }

    /**
     * Firmas asociadas a esta acta.
     */
    public function firmas(): HasMany
    {
        return $this->hasMany(Firma::class, 'acta_id');
    }

    /**
     * Evidencias fotográficas asociadas a esta acta.
     */
    public function evidencias(): HasMany
    {
        return $this->hasMany(Evidencia::class, 'acta_id');
    }

    /**
     * Usuario que aprobó el acta.
     */
    public function aprobadoPor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'aprobado_por');
    }

    /**
     * Usuario que rechazó el acta.
     */
    public function rechazadoPor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'rechazado_por');
    }

    /**
     * Acta anterior (si esta reemplaza a una rechazada).
     */
    public function actaAnterior(): BelongsTo
    {
        return $this->belongsTo(Acta::class, 'acta_anterior_id');
    }

    /**
     * Actas que reemplazan a esta (si fue rechazada).
     */
    public function actasPosteriores(): HasMany
    {
        return $this->hasMany(Acta::class, 'acta_anterior_id');
    }

    /**
     * Usuario que creó el acta.
     */
    public function creador(): BelongsTo
    {
        return $this->belongsTo(User::class, 'creado_por');
    }

    /**
     * Usuario que actualizó el acta por última vez.
     */
    public function actualizador(): BelongsTo
    {
        return $this->belongsTo(User::class, 'actualizado_por');
    }

    /**
     * Usuario que eliminó el acta (soft delete).
     */
    public function eliminador(): BelongsTo
    {
        return $this->belongsTo(User::class, 'eliminado_por');
    }

    // ==========================================
    // SCOPES (consultas reutilizables)
    // ==========================================

    public function scopePendientes($query)
    {
        return $query->where('estado_aprobacion', self::ESTADO_PENDIENTE);
    }

    public function scopeAprobadas($query)
    {
        return $query->where('estado_aprobacion', self::ESTADO_APROBADO);
    }

    public function scopeRechazadas($query)
    {
        return $query->where('estado_aprobacion', self::ESTADO_RECHAZADO);
    }

    public function scopeEntregas($query)
    {
        return $query->where('tipo_documento', self::TIPO_ENTREGA);
    }

    public function scopeDevoluciones($query)
    {
        return $query->where('tipo_documento', self::TIPO_DEVOLUCION);
    }

    // ==========================================
    // MÉTODOS DE NEGOCIO
    // ==========================================

    /**
     * Verifica si el acta está pendiente.
     */
    public function estaPendiente(): bool
    {
        return $this->estado_aprobacion === self::ESTADO_PENDIENTE;
    }

    /**
     * Verifica si el acta está aprobada.
     */
    public function estaAprobada(): bool
    {
        return $this->estado_aprobacion === self::ESTADO_APROBADO;
    }

    /**
     * Verifica si el acta está rechazada.
     */
    public function estaRechazada(): bool
    {
        return $this->estado_aprobacion === self::ESTADO_RECHAZADO;
    }

    /**
     * Verifica si es una entrega.
     */
    public function esEntrega(): bool
    {
        return $this->tipo_documento === self::TIPO_ENTREGA;
    }

    /**
     * Verifica si es una devolución.
     */
    public function esVenta(): bool
    {
        return $this->tipo_documento === self::TIPO_VENTA;
    }

    public function esDevolucion(): bool
    {
        return $this->tipo_documento === self::TIPO_DEVOLUCION;
    }
}
