<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Bloque: cuentas de asistentes de IA. Un campo por herramienta para poder contar licencias.
 *
 * @property bool $claude
 * @property bool $chatgpt
 * @property bool $gemini
 * @property bool $copilot
 * @property string|null $detalle
 */
class SolicitudIa extends Model
{
    public const HERRAMIENTAS = ['claude' => 'Claude', 'chatgpt' => 'ChatGPT', 'gemini' => 'Gemini', 'copilot' => 'Copilot'];

    public $timestamps = false;

    protected $table = 'solicitud_ias';

    protected $fillable = ['solicitud_id', 'claude', 'chatgpt', 'gemini', 'copilot', 'detalle'];

    protected function casts(): array
    {
        return ['claude' => 'boolean', 'chatgpt' => 'boolean', 'gemini' => 'boolean', 'copilot' => 'boolean'];
    }

    public function solicitud(): BelongsTo
    {
        return $this->belongsTo(Solicitud::class);
    }

    /**
     * @return list<string>
     */
    public function elegidas(): array
    {
        return array_values(array_filter(self::HERRAMIENTAS, fn (string $etiqueta, string $campo) => $this->{$campo}, ARRAY_FILTER_USE_BOTH));
    }
}
