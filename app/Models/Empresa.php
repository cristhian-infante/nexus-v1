<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Empresa extends Model
{
    use SoftDeletes;

    protected $fillable = ['ruc', 'razon_social', 'abreviatura', 'es_matriz', 'aplica_siga', 'aplica_sap'];

    protected $casts = ['aplica_siga' => 'boolean', 'aplica_sap' => 'boolean'];

    /**
     * Logo por abreviatura (archivos en public/images/logos, los mismos del login).
     * Se usa en las etiquetas de equipos; si una empresa no tiene logo se muestra su razón social.
     */
    public const LOGOS = [
        'OSF' => 'osf.svg',
        'PLX' => 'plx.png',
        'PLX2' => 'plx.png',
        'OFS' => 'oceanofishing.png',
        'ICCC' => 'colinas_del_chipe.png',
        'PAL' => 'pesquera_altair.png',
        'BFPA' => 'BLUEFISH-logo.png',
        'BFPE' => 'BLUEFISH-logo.png',
        'OCORP' => 'oceanocorp.png',
    ];

    public function getLogoUrlAttribute(): ?string
    {
        $archivo = self::LOGOS[$this->abreviatura] ?? null;

        return $archivo ? '/images/logos/'.rawurlencode($archivo) : null;
    }

    public function sedes()
    {
        return $this->belongsToMany(Sede::class, 'empresas_sede');
    }

    public function usuarios()
    {
        return $this->hasMany(Usuario::class);
    }

    public function equipos()
    {
        return $this->hasMany(Equipo::class);
    }
}
