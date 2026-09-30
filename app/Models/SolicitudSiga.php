<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * Bloque: accesos al ERP SIGA (empresas y un nivel de permiso por módulo).
 *
 * @property string|null $detalle
 */
class SolicitudSiga extends Model
{
    public const PERMISOS = ['creacion' => 'Creación', 'edicion' => 'Edición', 'eliminacion' => 'Eliminación', 'lectura' => 'Lectura'];

    public $timestamps = false;

    protected $table = 'solicitud_sigas';

    protected $fillable = ['solicitud_id', 'detalle'];

    public function solicitud(): BelongsTo
    {
        return $this->belongsTo(Solicitud::class);
    }

    public function empresas(): BelongsToMany
    {
        return $this->belongsToMany(Empresa::class, 'solicitud_siga_empresa');
    }

    public function accesos(): HasMany
    {
        return $this->hasMany(SolicitudSigaAcceso::class);
    }
}
