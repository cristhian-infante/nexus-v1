<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Un módulo de SIGA pedido con su nivel de permiso.
 *
 * @property int $modulo_siga_id
 * @property string $permiso
 */
class SolicitudSigaAcceso extends Model
{
    public $timestamps = false;

    protected $table = 'solicitud_siga_accesos';

    protected $fillable = ['solicitud_siga_id', 'modulo_siga_id', 'permiso'];

    public function modulo(): BelongsTo
    {
        return $this->belongsTo(ModuloSiga::class, 'modulo_siga_id');
    }
}
