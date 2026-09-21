<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Storage;

class Evidencia extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'equipo_id',
        'asignacion_id',
        'acta_id',              // ← NUEVO
        'solicitud_infra_id',
        'tipo_evento',
        'categoria',
        'disco',
        'ruta_archivo',
        'nombre_original',
        'mime_type',
        'tamano_bytes',
        'hash_sha256',
        'notas',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    // ─── RELACIONES ──────────────────────────────────────────

    public function equipo()
    {
        return $this->belongsTo(Equipo::class);
    }

    public function asignacion()
    {
        return $this->belongsTo(Asignacion::class);
    }

    public function acta()   // ← NUEVA
    {
        return $this->belongsTo(Acta::class);
    }

    public function solicitudInfra()
    {
        return $this->belongsTo(SolicitudInfra::class);
    }

    // ─── ACCESORES ──────────────────────────────────────────

    public function getUrlAttribute()
    {
        return Storage::disk($this->disco ?? 'uploads')->url($this->ruta_archivo);
    }

    // ─── SCOPES ─────────────────────────────────────────────

    public function scopeTipoEvento($query, $tipo)
    {
        return $query->where('tipo_evento', $tipo);
    }

    public function scopeEntrega($query)
    {
        return $query->where('tipo_evento', 'ENTREGA');
    }

    public function scopeDevolucion($query)
    {
        return $query->where('tipo_evento', 'DEVOLUCION');
    }

    public function scopeDeActa($query, $actaId)   // ← NUEVO
    {
        return $query->where('acta_id', $actaId);
    }
}