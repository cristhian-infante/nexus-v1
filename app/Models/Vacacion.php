<?php

namespace App\Models;

use App\Enums\EstadoVacacion;
use Carbon\CarbonInterface;
use Database\Factories\VacacionFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

/**
 * Vacaciones de un colaborador. El formato (Excel) se guarda en el disco privado y solo se
 * descarga por VacacionController, que valida quién puede verlo.
 *
 * @property int $id
 * @property string $codigo
 * @property int $user_id
 * @property CarbonInterface $fecha_inicio
 * @property CarbonInterface $fecha_fin
 * @property int $dias
 * @property EstadoVacacion $estado
 * @property string|null $observaciones
 * @property string|null $formato_ruta
 * @property string|null $formato_nombre
 * @property CarbonInterface|null $formato_subido_at
 * @property string|null $formato_firmado_ruta
 * @property int|null $firmado_por
 * @property CarbonInterface|null $firmado_at
 * @property string|null $motivo
 * @property int|null $creado_por
 */
class Vacacion extends Model
{
    /** @use HasFactory<VacacionFactory> */
    use HasFactory, SoftDeletes;

    /** Privado y fuera del proyecto: los formatos tienen datos personales */
    public const DISCO = 'uploads_privados';

    public const EXTENSIONES = ['xlsx', 'xls'];

    /** Tamaño máximo del formato, en KB */
    public const MAX_KB = 10240;

    /** A quién se le registran vacaciones: el personal de TI (se da a sus roles) */
    public const PERMISO_COLABORADOR = 'operaciones.vacaciones.colaborador';

    protected $table = 'vacaciones';

    protected $fillable = [
        'codigo', 'user_id', 'fecha_inicio', 'fecha_fin', 'dias', 'estado', 'observaciones',
        'formato_ruta', 'formato_nombre', 'formato_subido_at', 'formato_firmado_ruta',
        'firmado_por', 'firmado_at', 'motivo', 'creado_por', 'actualizado_por',
    ];

    protected $hidden = ['formato_ruta', 'formato_firmado_ruta'];

    protected $appends = ['tiene_formato', 'tiene_formato_firmado'];

    protected function casts(): array
    {
        return [
            'fecha_inicio' => 'date',
            'fecha_fin' => 'date',
            'dias' => 'integer',
            'estado' => EstadoVacacion::class,
            'formato_subido_at' => 'datetime',
            'firmado_at' => 'datetime',
        ];
    }

    /** "2026-40": año y semana ISO de la fecha de inicio, como en el registro anterior. */
    public static function codigoPara(CarbonInterface $inicio): string
    {
        return $inicio->format('o-W');
    }

    /** Días calendario, contando el de inicio y el de fin. */
    public static function diasEntre(CarbonInterface $inicio, CarbonInterface $fin): int
    {
        return (int) $inicio->copy()->startOfDay()->diffInDays($fin->copy()->startOfDay()) + 1;
    }

    public function colaborador(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function creador(): BelongsTo
    {
        return $this->belongsTo(User::class, 'creado_por');
    }

    public function firmante(): BelongsTo
    {
        return $this->belongsTo(User::class, 'firmado_por');
    }

    public function getTieneFormatoAttribute(): bool
    {
        return $this->formato_ruta !== null;
    }

    public function getTieneFormatoFirmadoAttribute(): bool
    {
        return $this->formato_firmado_ruta !== null;
    }

    /** La versión más reciente del formato: la firmada si existe. */
    public function rutaFormatoVigente(): ?string
    {
        return $this->formato_firmado_ruta ?? $this->formato_ruta;
    }

    /**
     * @param  Builder<Vacacion>  $query
     */
    public function scopeDelColaborador(Builder $query, int $userId): void
    {
        $query->where('user_id', $userId);
    }
}
