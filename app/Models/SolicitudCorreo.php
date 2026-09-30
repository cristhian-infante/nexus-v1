<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Bloque: cuenta de correo laboral y licencias adicionales de Microsoft 365.
 *
 * @property string $tipo
 * @property list<string>|null $licencias
 * @property string|null $detalle
 */
class SolicitudCorreo extends Model
{
    public const TIPOS = ['personal' => 'Personal', 'generica' => 'Genérica'];

    public const LICENCIAS = ['power_bi' => 'Microsoft Power BI', 'project' => 'Microsoft Project', 'visio' => 'Microsoft Visio'];

    public $timestamps = false;

    protected $table = 'solicitud_correos';

    protected $fillable = ['solicitud_id', 'tipo', 'licencias', 'detalle'];

    protected function casts(): array
    {
        return ['licencias' => 'array'];
    }

    public function solicitud(): BelongsTo
    {
        return $this->belongsTo(Solicitud::class);
    }
}
