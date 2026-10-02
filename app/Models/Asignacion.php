<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;

class Asignacion extends Model
{
    /**
     * Asignación vigente de la persona con un equipo del mismo tipo (laptop con laptop, celular
     * con celular). Si el equipo no tiene tipo, cualquier asignación vigente cuenta.
     */
    public static function activaDelMismoTipo(int $personaId, ?int $tipoActivoId): Builder
    {
        return static::query()
            ->where('persona_id', $personaId)
            ->whereNull('fecha_devolucion')
            ->when($tipoActivoId, fn ($q) => $q->whereHas('equipo', fn ($e) => $e->withTrashed()->where('tipo_activo_id', $tipoActivoId)));
    }

    use SoftDeletes;

    protected $table = 'asignaciones';

    protected $fillable = [
        'solicitud_id',
        'equipo_id',
        'persona_id',
        'fecha_asignacion',
        'entregado_por',
        'motivo_asignacion',
        'fecha_devolucion',
        'fecha_devolucion_estimada',
        'recibido_por',
        'motivo_devolucion',
        'observaciones',
        'precio_reposicion',
        'moneda_reposicion',
        'tipo_asignacion',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    protected $casts = [
        'fecha_asignacion' => 'datetime',
        'fecha_devolucion' => 'datetime',
        'fecha_devolucion_estimada' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
    ];

    // ─── SCOPES ─────────────────────────────────────────────

    public function scopeVigentes($query)
    {
        return $query->whereNull('fecha_devolucion');
    }

    public function scopeHistoricas($query)
    {
        return $query->whereNotNull('fecha_devolucion');
    }

    public function scopePorPersona($query, $personaId)
    {
        return $query->where('persona_id', $personaId);
    }

    public function scopePorEquipo($query, $equipoId)
    {
        return $query->where('equipo_id', $equipoId);
    }

    // ─── RELACIONES DE AUDITORÍA ────────────────────────────

    public function creador(): BelongsTo
    {
        return $this->belongsTo(User::class, 'creado_por');
    }

    public function actualizador(): BelongsTo
    {
        return $this->belongsTo(User::class, 'actualizado_por');
    }

    public function eliminador(): BelongsTo
    {
        return $this->belongsTo(User::class, 'eliminado_por');
    }

    // ─── RELACIONES PRINCIPALES ─────────────────────────────

    public function entregadoPor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'entregado_por');
    }

    public function recibidoPor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'recibido_por');
    }

    public function equipo(): BelongsTo
    {
        return $this->belongsTo(Equipo::class);
    }

    public function persona(): BelongsTo
    {
        return $this->belongsTo(Persona::class);
    }

    /** Solicitud de la que nació (la vincula TI al atenderla). */
    public function solicitud(): BelongsTo
    {
        return $this->belongsTo(Solicitud::class);
    }

    // ─── EVIDENCIAS ─────────────────────────────────────────

    public function evidencias(): HasMany
    {
        return $this->hasMany(Evidencia::class, 'asignacion_id');
    }

    public function evidenciasEntrega(): HasMany
    {
        return $this->hasMany(Evidencia::class, 'asignacion_id')
            ->where('tipo_evento', 'ENTREGA');
    }

    public function evidenciasDevolucion(): HasMany
    {
        return $this->hasMany(Evidencia::class, 'asignacion_id')
            ->where('tipo_evento', 'DEVOLUCION');
    }

    // ─── ACTAS (NUEVO) ──────────────────────────────────────

    /**
     * Todas las actas de esta asignación (entrega + devolución).
     */
    public function actas(): HasMany
    {
        return $this->hasMany(Acta::class, 'asignacion_id');
    }

    /**
     * Acta de entrega de esta asignación.
     */
    public function actaEntrega(): HasOne
    {
        return $this->hasOne(Acta::class, 'asignacion_id')
            ->where('tipo_documento', Acta::TIPO_ENTREGA);
    }

    /**
     * Acta de devolución de esta asignación.
     */
    public function actaDevolucion(): HasOne
    {
        return $this->hasOne(Acta::class, 'asignacion_id')
            ->where('tipo_documento', Acta::TIPO_DEVOLUCION);
    }

    // ─── ACCESORES ──────────────────────────────────────────

    public function getVigenteAttribute(): bool
    {
        return is_null($this->fecha_devolucion);
    }
}
