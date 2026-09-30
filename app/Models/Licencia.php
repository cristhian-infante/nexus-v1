<?php

namespace App\Models;

use App\Enums\TipoLicencia;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Licencia extends Model
{
    use SoftDeletes;

    protected $table = 'licencias';

    /** Días antes del vencimiento en que una licencia pasa a "por vencer". */
    public const DIAS_POR_VENCER = 30;

    public const VIGENCIAS = ['sin_vencimiento', 'vigente', 'por_vencer', 'vencida'];

    protected $fillable = [
        'software_id',
        'tipo_licencia',
        'clave',
        'cantidad_puestos',
        'proveedor',
        'numero_documento',
        'documento_url',           // enlace al archivo de la factura u orden
        'costo',
        'moneda',
        'fecha_adquisicion',
        'fecha_inicio',
        'fecha_vencimiento',
        'observaciones',
        'estado',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    protected $casts = [
        'tipo_licencia' => TipoLicencia::class,
        // Se guarda cifrada con APP_KEY; solo se descifra al leerla desde el modelo
        'clave' => 'encrypted',
        'cantidad_puestos' => 'integer',
        'costo' => 'decimal:2',
        'fecha_adquisicion' => 'date:Y-m-d',
        'fecha_inicio' => 'date:Y-m-d',
        'fecha_vencimiento' => 'date:Y-m-d',
        'estado' => 'boolean',
    ];

    // La clave nunca se envía en listados ni en JSON: se pide aparte (LicenciaController::revelarClave)
    protected $hidden = ['clave'];

    protected $appends = ['vigencia', 'dias_para_vencer', 'tiene_clave'];

    // ---------------------------------------------------------------
    // Relaciones
    // ---------------------------------------------------------------

    public function software()
    {
        return $this->belongsTo(Software::class);
    }

    public function creador()
    {
        return $this->belongsTo(User::class, 'creado_por');
    }

    public function actualizador()
    {
        return $this->belongsTo(User::class, 'actualizado_por');
    }

    public function eliminador()
    {
        return $this->belongsTo(User::class, 'eliminado_por');
    }

    /** Instalaciones (equipo_software) que usan esta licencia: cada una ocupa un puesto. */
    public function instalaciones()
    {
        return $this->hasMany(Equipo_Software::class, 'licencia_id');
    }

    public function equipos()
    {
        return $this->belongsToMany(Equipo::class, 'equipo_software')->withPivot('licencia_id')->withTimestamps();
    }

    // ---------------------------------------------------------------
    // Atributos calculados (no se guardan: dependen de la fecha actual)
    // ---------------------------------------------------------------

    public function getVigenciaAttribute(): string
    {
        if (! $this->fecha_vencimiento) {
            return 'sin_vencimiento';
        }
        $dias = $this->dias_para_vencer;

        return match (true) {
            $dias < 0 => 'vencida',
            $dias <= self::DIAS_POR_VENCER => 'por_vencer',
            default => 'vigente',
        };
    }

    public function getDiasParaVencerAttribute(): ?int
    {
        return $this->fecha_vencimiento
            ? (int) now()->startOfDay()->diffInDays($this->fecha_vencimiento->startOfDay(), false)
            : null;
    }

    public function getTieneClaveAttribute(): bool
    {
        return filled($this->getRawOriginal('clave'));
    }

    /** Filtra por vigencia en la base de datos (mismos criterios que getVigenciaAttribute). */
    public function scopeVigencia(Builder $query, array $vigencias): Builder
    {
        $hoy = now()->toDateString();
        $limite = now()->addDays(self::DIAS_POR_VENCER)->toDateString();

        return $query->where(function (Builder $q) use ($vigencias, $hoy, $limite) {
            foreach ($vigencias as $vigencia) {
                match ($vigencia) {
                    'sin_vencimiento' => $q->orWhereNull('fecha_vencimiento'),
                    'vencida' => $q->orWhere('fecha_vencimiento', '<', $hoy),
                    'por_vencer' => $q->orWhereBetween('fecha_vencimiento', [$hoy, $limite]),
                    'vigente' => $q->orWhere('fecha_vencimiento', '>', $limite),
                    default => null,
                };
            }
        });
    }
}
