<?php

namespace App\Models;

use App\Enums\ActualizacionSiga;
use App\Enums\EstadoTicket;
use App\Enums\GrupoTicket;
use App\Enums\PrioridadTicket;
use Database\Factories\TicketFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property GrupoTicket $grupo
 * @property int $numero
 * @property string $titulo
 * @property string $descripcion
 * @property EstadoTicket $estado
 * @property PrioridadTicket $prioridad
 * @property int $categoria_id
 * @property int|null $modulo_siga_id
 * @property ActualizacionSiga|null $actualizacion_siga
 * @property int|null $aplicacion_interna_id
 * @property int|null $sede_id
 * @property int|null $equipo_id
 * @property int $creador_id
 * @property int|null $asignado_id
 * @property string|null $solucion
 * @property Carbon|null $resuelto_at
 * @property Carbon|null $cerrado_at
 * @property Carbon|null $primera_respuesta_at
 * @property Carbon|null $vence_respuesta_at
 * @property Carbon|null $vence_resolucion_at
 * @property Carbon|null $pausado_desde
 * @property int $segundos_en_pausa
 * @property Carbon|null $aviso_vencimiento_at
 * @property Carbon|null $recordatorio_cierre_at
 * @property bool $cerrado_por_silencio
 * @property-read string $codigo
 */
class Ticket extends Model
{
    /** @use HasFactory<TicketFactory> */
    use HasFactory;

    protected $fillable = [
        'grupo',
        'numero',
        'titulo',
        'descripcion',
        'estado',
        'prioridad',
        'categoria_id',
        'modulo_siga_id',
        'actualizacion_siga',
        'aplicacion_interna_id',
        'sede_id',
        'equipo_id',
        'creador_id',
        'asignado_id',
        'solucion',
        'resuelto_at',
        'cerrado_at',
        'primera_respuesta_at',
        'vence_respuesta_at',
        'vence_resolucion_at',
        'pausado_desde',
        'segundos_en_pausa',
        'aviso_vencimiento_at',
        'recordatorio_cierre_at',
        'cerrado_por_silencio',
    ];

    protected $appends = ['codigo'];

    /**
     * Red de seguridad: si no llega el número, toma el siguiente del grupo. TicketService::crear
     * lo calcula con bloqueo y reintento; esto cubre factories e importaciones.
     */
    protected static function booted(): void
    {
        static::creating(function (Ticket $ticket) {
            $ticket->numero ??= ((int) static::where('grupo', $ticket->grupo->value)->max('numero')) + 1;
        });
    }

    protected function casts(): array
    {
        return [
            'grupo' => GrupoTicket::class,
            'estado' => EstadoTicket::class,
            'prioridad' => PrioridadTicket::class,
            'actualizacion_siga' => ActualizacionSiga::class,
            'numero' => 'integer',
            'resuelto_at' => 'datetime',
            'cerrado_at' => 'datetime',
            'primera_respuesta_at' => 'datetime',
            'vence_respuesta_at' => 'datetime',
            'vence_resolucion_at' => 'datetime',
            'pausado_desde' => 'datetime',
            'segundos_en_pausa' => 'integer',
            'aviso_vencimiento_at' => 'datetime',
            'recordatorio_cierre_at' => 'datetime',
            'cerrado_por_silencio' => 'boolean',
        ];
    }

    // ---------------------------------------------------------------
    // Relaciones
    // ---------------------------------------------------------------

    public function categoria(): BelongsTo
    {
        return $this->belongsTo(TicketCategoria::class, 'categoria_id');
    }

    public function moduloSiga(): BelongsTo
    {
        return $this->belongsTo(ModuloSiga::class);
    }

    public function aplicacionInterna(): BelongsTo
    {
        return $this->belongsTo(AplicacionInterna::class);
    }

    public function sede(): BelongsTo
    {
        return $this->belongsTo(Sede::class);
    }

    public function equipo(): BelongsTo
    {
        return $this->belongsTo(Equipo::class);
    }

    public function creador(): BelongsTo
    {
        return $this->belongsTo(User::class, 'creador_id');
    }

    public function asignado(): BelongsTo
    {
        return $this->belongsTo(User::class, 'asignado_id');
    }

    public function comentarios(): HasMany
    {
        return $this->hasMany(TicketComentario::class)->orderBy('created_at')->orderBy('id');
    }

    public function adjuntos(): HasMany
    {
        return $this->hasMany(TicketAdjunto::class);
    }

    public function historial(): HasMany
    {
        return $this->hasMany(TicketHistorial::class)->orderBy('created_at')->orderBy('id');
    }

    // ---------------------------------------------------------------
    // Accessors y scopes
    // ---------------------------------------------------------------

    /** Número visible: TK-00001 (soporte) o SA-00001 (SIGA y Apps). */
    public function getCodigoAttribute(): string
    {
        return sprintf('%s-%05d', $this->grupo->prefijo(), $this->numero);
    }

    /** Solo los tickets que el usuario puede abrir: TI ve todos; el resto, los suyos. */
    public function scopeVisiblesPara(Builder $query, User $user): Builder
    {
        if ($user->can('soporte.tickets.ver-todos')) {
            return $query;
        }

        return $query->where('creador_id', $user->id);
    }

    public function scopeActivos(Builder $query): Builder
    {
        return $query->whereIn('estado', EstadoTicket::activos());
    }

    /** En atención, con el reloj corriendo y el plazo de resolución ya vencido. */
    public function scopeVencidos(Builder $query): Builder
    {
        return $query->activos()
            ->whereNull('pausado_desde')
            ->whereNotNull('vence_resolucion_at')
            ->where('vence_resolucion_at', '<', now());
    }
}
