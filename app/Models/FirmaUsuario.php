<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class FirmaUsuario extends Model
{
    use SoftDeletes;

    protected $table = 'firmas_usuarios';

    protected $fillable = [
        'user_id',
        'ruta_imagen',
        'nombre_mostrar',
        'cargo',
        'email_contacto',
        'notas',
        'activo',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    protected $casts = [
        'activo' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
    ];

    protected $appends = ['url'];

    // =========================================================
    //  RELACIONES
    // =========================================================

    /** Usuario al que pertenece esta firma. */
    public function user(): BelongsTo { return $this->belongsTo(User::class); }

    /** Usuario que creó esta firma. */
    public function creador(): BelongsTo { return $this->belongsTo(User::class, 'creado_por'); }

    /** Usuario que actualizó esta firma por última vez. */
    public function actualizador(): BelongsTo { return $this->belongsTo(User::class, 'actualizado_por'); }

    /** Usuario que eliminó esta firma (soft delete). */
    public function eliminador(): BelongsTo { return $this->belongsTo(User::class, 'eliminado_por'); }

    // =========================================================
    //  SCOPES
    // =========================================================

    /** Solo firmas activas. */
    public function scopeActivas($query) { return $query->where('activo', true); }

    /** Solo firmas inactivas. */
    public function scopeInactivas($query) { return $query->where('activo', false); }

    // =========================================================
    //  ACCESSORS
    // =========================================================

    /**
     * URL pública completa de la imagen de la firma.
     * Ej: http://localhost:8000/uploads/firmas_usuarios/luis-velasquez.png
     */
    public function getUrlAttribute(): ?string { if (!$this->ruta_imagen) { return null; } return asset('uploads/' . ltrim($this->ruta_imagen, '/')); }

    /**
     * Nombre corto de la firma (para tooltips o listas compactas).
     */
    public function getNombreCortoAttribute(): string
    {
        $partes = explode(' ', trim($this->nombre_mostrar));
        if (count($partes) <= 2) {
            return $this->nombre_mostrar;
        }
        return $partes[0] . ' ' . $partes[1];
    }
}