<?php

namespace App\Models;

use App\Enums\EstadoSolicitud;
use Database\Factories\SolicitudFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Carbon;

/**
 * Solicitud de accesos y equipos (RQ-00001).
 *
 * @property int $id
 * @property int $numero
 * @property int $solicitante_id
 * @property string $para_quien
 * @property string $persona_nombre
 * @property EstadoSolicitud $estado
 * @property int|null $area_id
 * @property int|null $jefe_id
 * @property int|null $gerente_id
 * @property Carbon|null $aprobada_jefe_at
 * @property Carbon|null $aprobada_gerente_at
 * @property bool $autoaprobada
 * @property int|null $atendido_por
 * @property-read string $codigo
 */
class Solicitud extends Model
{
    /** @use HasFactory<SolicitudFactory> */
    use HasFactory;

    public const PARA_QUIEN = ['para_mi' => 'Para mí', 'ingreso_nuevo' => 'Para un ingreso nuevo'];

    public const CANALES = ['teams' => 'Chat de Teams', 'correo' => 'Correo electrónico'];

    protected $table = 'solicitudes';

    protected $fillable = [
        'numero', 'solicitante_id', 'para_quien', 'persona_nombre', 'fecha_ingreso', 'documento', 'cargo',
        'empresa_id', 'area_id', 'sede_id', 'supervisor', 'contacto', 'canal_notificacion', 'estado',
        'jefe_id', 'aprobada_jefe_at', 'gerente_id', 'aprobada_gerente_at', 'autoaprobada',
        'rechazada_por', 'motivo_rechazo', 'atendido_por', 'en_atencion_at', 'completada_at', 'notas_atencion',
    ];

    protected $appends = ['codigo'];

    protected function casts(): array
    {
        return [
            'estado' => EstadoSolicitud::class,
            'numero' => 'integer',
            'fecha_ingreso' => 'date:Y-m-d',
            'aprobada_jefe_at' => 'datetime',
            'aprobada_gerente_at' => 'datetime',
            'autoaprobada' => 'boolean',
            'en_atencion_at' => 'datetime',
            'completada_at' => 'datetime',
        ];
    }

    /** Si no llega número, toma el siguiente (el servicio lo calcula con bloqueo al crear). */
    protected static function booted(): void
    {
        static::creating(function (Solicitud $solicitud) {
            $solicitud->numero ??= ((int) static::max('numero')) + 1;
        });
    }

    // ---------------------------------------------------------------
    // Relaciones
    // ---------------------------------------------------------------

    public function solicitante(): BelongsTo
    {
        return $this->belongsTo(User::class, 'solicitante_id');
    }

    public function empresa(): BelongsTo
    {
        return $this->belongsTo(Empresa::class);
    }

    public function area(): BelongsTo
    {
        return $this->belongsTo(Area::class);
    }

    public function sede(): BelongsTo
    {
        return $this->belongsTo(Sede::class);
    }

    public function jefe(): BelongsTo
    {
        return $this->belongsTo(User::class, 'jefe_id');
    }

    public function gerente(): BelongsTo
    {
        return $this->belongsTo(User::class, 'gerente_id');
    }

    public function rechazadaPor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'rechazada_por');
    }

    public function tecnico(): BelongsTo
    {
        return $this->belongsTo(User::class, 'atendido_por');
    }

    public function correo(): HasOne
    {
        return $this->hasOne(SolicitudCorreo::class);
    }

    public function siga(): HasOne
    {
        return $this->hasOne(SolicitudSiga::class);
    }

    public function sap(): HasOne
    {
        return $this->hasOne(SolicitudSap::class);
    }

    public function ia(): HasOne
    {
        return $this->hasOne(SolicitudIa::class);
    }

    public function equipo(): HasOne
    {
        return $this->hasOne(SolicitudEquipo::class);
    }

    public function historial(): HasMany
    {
        return $this->hasMany(SolicitudHistorial::class)->orderBy('created_at')->orderBy('id');
    }

    public function asignaciones(): HasMany
    {
        return $this->hasMany(Asignacion::class);
    }

    // ---------------------------------------------------------------
    // Accessors y scopes
    // ---------------------------------------------------------------

    public function getCodigoAttribute(): string
    {
        return sprintf('RQ-%05d', $this->numero);
    }

    /** Quién debe decidir ahora, si está esperando aprobación. */
    public function aprobadorActualId(): ?int
    {
        return match ($this->estado) {
            EstadoSolicitud::PendJefe => $this->jefe_id,
            EstadoSolicitud::PendGerencia => $this->gerente_id,
            default => null,
        };
    }

    /** Resumen corto de lo pedido ("Correo; SIGA (3 módulos); Equipos (laptop)"). */
    public function resumen(): string
    {
        $partes = [];
        if ($this->correo) {
            $partes[] = 'Correo';
        }
        if ($this->siga) {
            $modulos = $this->siga->accesos->count();
            $partes[] = $modulos ? "SIGA ({$modulos} ".($modulos === 1 ? 'módulo' : 'módulos').')' : 'SIGA';
        }
        if ($this->sap) {
            $partes[] = 'SAP';
        }
        if ($this->ia) {
            $elegidas = $this->ia->elegidas();
            $partes[] = 'IA'.($elegidas ? ' ('.implode(', ', $elegidas).')' : '');
        }
        if ($this->equipo) {
            $items = $this->equipo->elegidos();
            $partes[] = 'Equipos'.($items ? ' ('.implode(', ', $items).')' : '');
        }

        return implode('; ', $partes) ?: 'Sin detalle';
    }

    /**
     * Solicitudes de equipos que TI está por atender o atendiendo para esta persona: las suyas
     * ("para mí") o la de su ingreso (por documento).
     */
    public function scopeDeEquiposPendientesPara(Builder $query, Persona $persona): Builder
    {
        return $query
            ->whereIn('estado', [EstadoSolicitud::Aprobada, EstadoSolicitud::EnAtencion])
            ->whereHas('equipo')
            ->where(fn (Builder $q) => $q
                ->where(fn (Builder $mia) => $mia->where('para_quien', 'para_mi')
                    ->whereHas('solicitante', fn (Builder $u) => $u->where('persona_id', $persona->id)))
                ->when($persona->numero_documento, fn (Builder $q) => $q
                    ->orWhere(fn (Builder $nuevo) => $nuevo->where('para_quien', 'ingreso_nuevo')
                        ->where('documento', $persona->numero_documento))));
    }

    /** Las que el usuario puede ver: TI todas; el resto, las suyas y las que le toca aprobar. */
    public function scopeVisiblesPara(Builder $query, User $user): Builder
    {
        if ($user->can('soporte.solicitudes.ver-todas')) {
            return $query;
        }

        return $query->where(fn (Builder $q) => $q
            ->where('solicitante_id', $user->id)
            ->orWhere('jefe_id', $user->id)
            ->orWhere('gerente_id', $user->id));
    }

    /** Las que esperan la decisión de este usuario. */
    public function scopePorAprobarDe(Builder $query, User $user): Builder
    {
        return $query->where(fn (Builder $q) => $q
            ->where(fn (Builder $j) => $j->where('estado', EstadoSolicitud::PendJefe)->where('jefe_id', $user->id))
            ->orWhere(fn (Builder $g) => $g->where('estado', EstadoSolicitud::PendGerencia)->where('gerente_id', $user->id)));
    }
}
