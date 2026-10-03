<?php

namespace App\Models;

use App\Enums\TipoSoftware;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Collection;

class Equipo extends Model
{
    use SoftDeletes;

    protected $table = 'equipos';

    public function getRouteKeyName()
    {
        return 'etiqueta';
    }

    protected $fillable = [
        'etiqueta', 'estado', 'modalidad_adquisicion', 'precio_compra', 'precio_alquiler', 'archivo_adquisicion',
        'tipo_activo_id', 'fabricante_id', 'modelo_id', 'empresa_id', 'sede_id',
        'numero_serie', 'color', 'ip', 'mac_wifi', 'mac_ethernet',
        'nombre_pc', 'nombre_usuario_pc', 'dominio', 'os_licenciado',
        'vpn', 'accesos_remotos',
        'ultimo_mantenimiento', 'notas_condicion',
        'motivo_baja',
        'creado_por', 'actualizado_por', 'eliminado_por',
    ];

    public const ESTADOS = [
        'DISPONIBLE',
        'ASIGNADO',
        'RESERVADO',
        'INOPERATIVO',
        'EN_MANTENIMIENTO',
        'EN_REPARACION',
        'INACTIVO',
    ];

    /** Estados desde los que se puede asignar: el reservado se aparta justamente para entregarlo */
    public const ESTADOS_ASIGNABLES = ['DISPONIBLE', 'RESERVADO'];

    /** Herramientas de soporte remoto: valor guardado => nombre visible */
    public const HERRAMIENTAS_REMOTAS = [
        'Anydesk' => 'AnyDesk',
        'Rustdesk' => 'RustDesk',
        'Teamviewer' => 'TeamViewer',
        'Otro' => 'Otro',
    ];

    protected $casts = [
        // [{herramienta: 'Anydesk', codigo: '123 456 789'}, ...]
        'accesos_remotos' => 'array',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
    ];

    // RELACIONES CON CATÁLOGOS
    public function tipoActivo(): BelongsTo
    {
        return $this->belongsTo(TipoActivo::class);
    }

    public function fabricante(): BelongsTo
    {
        return $this->belongsTo(Fabricante::class);
    }

    public function modelo(): BelongsTo
    {
        return $this->belongsTo(Modelo::class);
    }

    // SOFTWARE INSTALADO (tabla equipo_software): 1 sistema operativo, 0-1 antivirus (aplicación marcada), N aplicaciones
    public function software(): BelongsToMany
    {
        return $this->belongsToMany(Software::class, 'equipo_software')
            ->withPivot('id', 'licencia_id', 'fecha_instalacion')
            ->wherePivotNull('deleted_at')
            ->withTimestamps();
    }

    /**
     * Accesores calculados sobre la relación software. Para enviarlos al front:
     *   $equipo->load('software')->append(Equipo::SOFTWARE_APPENDS)
     */
    public const SOFTWARE_APPENDS = ['sistema_operativo', 'antivirus', 'aplicaciones'];

    protected function softwareDeTipo(TipoSoftware $tipo): Collection
    {
        return $this->software->filter(fn (Software $s) => $s->tipo === $tipo)->values();
    }

    public function getSistemaOperativoAttribute(): ?Software
    {
        return $this->softwareDeTipo(TipoSoftware::SistemaOperativo)->first();
    }

    public function getAntivirusAttribute(): ?Software
    {
        return $this->softwareDeTipo(TipoSoftware::Aplicacion)->first(fn (Software $s) => $s->es_antivirus);
    }

    /** Todas las aplicaciones, incluido el antivirus (que se elige entre ellas). */
    public function getAplicacionesAttribute(): Collection
    {
        return $this->softwareDeTipo(TipoSoftware::Aplicacion);
    }

    // RELACIONES EXISTENTES
    public function empresa(): BelongsTo
    {
        return $this->belongsTo(Empresa::class)->withTrashed();
    }

    public function proveedor(): BelongsTo
    {
        return $this->belongsTo(Proveedor::class)->withTrashed();
    }

    public function sede(): BelongsTo
    {
        return $this->belongsTo(Sede::class)->withTrashed();
    }

    public function asignaciones(): HasMany
    {
        return $this->hasMany(Asignacion::class)->orderByDesc('fecha_asignacion');
    }

    public function asignacionActual(): HasOne
    {
        return $this->hasOne(Asignacion::class)->whereNull('fecha_devolucion');
    }

    public function usuarioActual(): ?Persona
    {
        return $this->asignacionActual?->persona;
    }

    public function checklist_seguridad(): HasOne
    {
        return $this->hasOne(ChecklistSeguridad::class);
    }

    public function mantenimientos(): HasMany
    {
        return $this->hasMany(Mantenimiento::class);
    }

    public function item_compra(): HasMany
    {
        return $this->hasMany(CompraItem::class);
    }

    public function creador(): BelongsTo
    {
        return $this->belongsTo(User::class, 'creado_por');
    }

    public function actualizador(): BelongsTo
    {
        return $this->belongsTo(User::class, 'actualizado_por');
    }

    public function eliminador(): BelongsTo
    {
        return $this->belongsTo(User::class, 'eliminado_por');
    }

    // MÉTODO PARA AUTOCOMPLETAR DESDE MODELO
    public function autocompletarDesdeModelo(): void
    {
        if (! $this->modelo) {
            return;
        }
        $especificaciones = $this->modelo->especificaciones_base ?? [];
        if (isset($especificaciones['cpu']) && empty($this->cpu)) {
            $this->cpu = $especificaciones['cpu'];
        }
        if (isset($especificaciones['ram_gb']) && empty($this->ram_gb)) {
            $this->ram_gb = $especificaciones['ram_gb'];
        }
        if (isset($especificaciones['disco_duro_gb']) && empty($this->disco_duro_gb)) {
            $this->disco_duro_gb = $especificaciones['disco_duro_gb'];
        }
        if (isset($especificaciones['ssd_gb']) && empty($this->ssd_gb)) {
            $this->ssd_gb = $especificaciones['ssd_gb'];
        }
        if (empty($this->tipo_activo_id) && $this->modelo->tipo_activo_id) {
            $this->tipo_activo_id = $this->modelo->tipo_activo_id;
        }
        if (empty($this->fabricante_id) && $this->modelo->fabricante_id) {
            $this->fabricante_id = $this->modelo->fabricante_id;
        }
        $this->save();
    }

    // OBTENER ESPECIFICACIONES COMPLETAS
    public function getEspecificacionesCompletasAttribute(): array
    {
        return [
            'tipo' => $this->tipoActivo?->nombre,
            'fabricante' => $this->fabricante?->nombre,
            'modelo' => $this->modelo?->nombre,
            'cpu' => $this->cpu,
            'ram_gb' => $this->ram_gb,
            'disco_duro_gb' => $this->disco_duro_gb,
            'ssd_gb' => $this->ssd_gb,
            'sistema_operativo' => $this->sistema_operativo?->nombre_completo,
            'antivirus' => $this->antivirus?->nombre_completo,
        ];
    }

    // SCOPES
    public function scopeActivos($query)
    {
        return $query->where('estado', 'ACTIVO');
    }

    public function scopeDisponibles($query)
    {
        return $query->whereDoesntHave('asignacionActual');
    }

    public function scopePorTipo($query, $tipoId)
    {
        return $query->where('tipo_activo_id', $tipoId);
    }

    public function scopePorModelo($query, $modeloId)
    {
        return $query->where('modelo_id', $modeloId);
    }

    public function scopePorEmpresa($query, $empresaId)
    {
        return $query->where('empresa_id', $empresaId);
    }

    public function scopePorSede($query, $sedeId)
    {
        return $query->where('sede_id', $sedeId);
    }

    // MÉTODO ASIGNAR
    public function asignarA(Usuario $usuario, ?string $motivo = null, ?\DateTimeInterface $fecha = null): Asignacion
    {
        $fecha ??= now();
        $this->asignacionActual?->update([
            'fecha_devolucion' => $fecha,
            'motivo' => $motivo ?? 'Reasignación automática',
            'creado_por' => auth()->id() ?? 'system',
        ]);

        return $this->asignaciones()->create([
            'usuario_id' => $usuario->id,
            'fecha_asignacion' => $fecha,
            'fecha_devolucion' => null,
            'motivo' => $motivo,
            'creado_por' => auth()->id() ?? 'system',
        ]);
    }

    // MÉTODO DAR DE BAJA
    public function darDeBaja(string $motivo): void
    {
        $this->update([
            'estado' => 'INACTIVO',
            'motivo_baja' => $motivo,
        ]);
        $this->asignacionActual?->update([
            'fecha_devolucion' => now(),
            'motivo' => "Baja de equipo: {$motivo}",
            'creado_por' => auth()->id() ?? 'system',
        ]);
    }

    // === RELACIONES DE EVIDENCIAS ACTUALIZADAS ===
    // Ahora usan hasMany con equipo_id en lugar de morphMany

    /**
     * Todas las evidencias del equipo
     */
    public function evidencias(): HasMany
    {
        return $this->hasMany(Evidencia::class, 'equipo_id');
    }

    /**
     * Evidencias de registro inicial
     */
    public function evidenciasRegistro(): HasMany
    {
        return $this->hasMany(Evidencia::class, 'equipo_id')
            ->where('tipo_evento', 'REGISTRO_INICIAL');
    }

    /**
     * Evidencias de mantenimiento
     */
    public function evidenciasMantenimiento(): HasMany
    {
        return $this->hasMany(Evidencia::class, 'equipo_id')
            ->where('tipo_evento', 'MANTENIMIENTO');
    }

    /**
     * Evidencias de baja
     */
    public function evidenciasBaja(): HasMany
    {
        return $this->hasMany(Evidencia::class, 'equipo_id')
            ->where('tipo_evento', 'BAJA');
    }

    /**
     * Evidencias de inspección
     */
    public function evidenciasInspeccion(): HasMany
    {
        return $this->hasMany(Evidencia::class, 'equipo_id')
            ->where('tipo_evento', 'INSPECCION');
    }

    // === FIN RELACIONES DE EVIDENCIAS ===

    // RELACION DE FIRMAS
    public function firmas()
    {
        return $this->morphMany(Firma::class, 'firmable');
    }

    // Compra activa que actualmente "posee" este equipo, si existe
    public function compraActiva(?int $exceptCompraId = null)
    {
        return $this->item_compra()
            ->whereHas('compra', fn ($c) => $c->whereIn('estado_compra', Compra::ESTADOS_ACTIVOS))
            ->when($exceptCompraId, fn ($q) => $q->where('compra_id', '!=', $exceptCompraId))
            ->with('compra')
            ->first();
    }

    // Equipos SIN una compra activa (o sin ninguna compra) — nombre distinto para no chocar
    // con el scopeDisponibles() que ya usas para asignaciones
    public function scopeSinCompraActiva($query, ?int $exceptCompraId = null)
    {
        return $query->whereDoesntHave('item_compra', function ($q) use ($exceptCompraId) {
            $q->whereHas('compra', fn ($c) => $c->whereIn('estado_compra', Compra::ESTADOS_ACTIVOS))
                ->when($exceptCompraId, fn ($q2) => $q2->where('compra_id', '!=', $exceptCompraId));
        });
    }

    public function estadoHistorial(): HasMany
    {
        return $this->hasMany(EquipoEstadoHistorial::class)->orderByDesc('fecha_cambio');
    }

    public function ultimoCambioEstado(): HasOne
    {
        return $this->hasOne(EquipoEstadoHistorial::class)->latestOfMany('fecha_cambio');
    }
}
