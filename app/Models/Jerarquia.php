<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Jerarquia extends Model
{
    use SoftDeletes;

    protected $table = 'jerarquias';

    protected $fillable = [
        'persona_id',
        'jefe_directo_id',
        'gerente_id',
        'jefe_es_gerente',
        'empresa_id',
        'sede_id',
        'tipo_flujo',
        'vigente_desde',
        'vigente_hasta',
        'activo',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    protected $casts = [
        'jefe_es_gerente' => 'boolean',
        'activo'          => 'boolean',
        'vigente_desde'   => 'date',
        'vigente_hasta'   => 'date',
    ];

    public function persona(): BelongsTo
    {
        return $this->belongsTo(Persona::class, 'persona_id');
    }

    public function jefeDirecto(): BelongsTo
    {
        return $this->belongsTo(Persona::class, 'jefe_directo_id');
    }

    public function gerente(): BelongsTo
    {
        return $this->belongsTo(Persona::class, 'gerente_id');
    }

    // Helper: obtiene la jerarquía activa de una persona para un flujo
    public static function activaPara(int $personaId, ?string $tipoFlujo = null): ?self
    {
        return static::where('persona_id', $personaId)
            ->where('activo', true)
            ->when($tipoFlujo, fn ($q) => $q->where(function ($q2) use ($tipoFlujo) {
                $q2->where('tipo_flujo', $tipoFlujo)->orWhereNull('tipo_flujo');
            }))
            ->where(function ($q) {
                $q->whereNull('vigente_desde')->orWhere('vigente_desde', '<=', now());
            })
            ->where(function ($q) {
                $q->whereNull('vigente_hasta')->orWhere('vigente_hasta', '>=', now());
            })
            ->orderByRaw("CASE WHEN tipo_flujo = ? THEN 0 ELSE 1 END", [$tipoFlujo ?? ''])
            ->latest('vigente_desde')
            ->first();
    }
}