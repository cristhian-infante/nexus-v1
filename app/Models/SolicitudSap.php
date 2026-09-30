<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

/**
 * Bloque: acceso a SAP (sociedades y un solo modo para todas).
 *
 * @property string $modo
 * @property string|null $detalle
 */
class SolicitudSap extends Model
{
    /** Lectura por defecto: si nadie se fija, el error es pedir de menos y no de más. */
    public const MODOS = ['lectura' => 'Lectura', 'escritura' => 'Escritura'];

    public $timestamps = false;

    protected $table = 'solicitud_saps';

    protected $fillable = ['solicitud_id', 'modo', 'detalle'];

    public function solicitud(): BelongsTo
    {
        return $this->belongsTo(Solicitud::class);
    }

    public function empresas(): BelongsToMany
    {
        return $this->belongsToMany(Empresa::class, 'solicitud_sap_empresa');
    }
}
