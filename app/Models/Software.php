<?php

namespace App\Models;

use App\Enums\TipoSoftware;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Software extends Model
{
    use SoftDeletes;

    protected $table = 'software';

    public const ARQUITECTURAS = ['x64', 'x86', 'arm64'];

    /** Ficha de las aplicaciones (los antivirus son aplicaciones con es_antivirus). */
    public const CRITICIDADES = [
        'mision_critica' => 'Misión crítica (detiene la operación)',
        'alta' => 'Alta',
        'media' => 'Media',
        'baja' => 'Baja',
    ];

    public const TIPOS_APLICACION = [
        'monolito_web' => 'Monolito web',
        'microservicio_api' => 'Microservicio / API',
        'batch_job' => 'Batch / Job',
        'movil' => 'Móvil',
        'escritorio' => 'Escritorio',
        'saas' => 'SaaS de terceros',
    ];

    public const CICLOS_VIDA = [
        'en_desarrollo' => 'En desarrollo',
        'en_produccion' => 'En producción',
        'en_mantenimiento' => 'En mantenimiento',
        'deprecada' => 'Deprecada',
        'en_retiro' => 'En retiro',
    ];

    public const INFRAESTRUCTURAS = [
        'on_premise' => 'On-premise (servidor propio)',
        'azure' => 'Nube Azure',
        'aws' => 'Nube AWS',
        'gcp' => 'Nube Google',
        'hibrido' => 'Híbrido',
        'hosting' => 'Hosting de terceros',
    ];

    public const MECANISMOS_DESPLIEGUE = [
        'kubernetes' => 'Kubernetes / Helm',
        'docker_compose' => 'Docker Compose',
        'maquina_virtual' => 'Máquina virtual',
        'bare_metal' => 'Bare metal',
    ];

    protected $fillable = [
        'tipo',                    // string
        'nombre',                  // string
        'nombre_mostrar',          // string nullable
        'version',                 // string (empezará vacío '' en lugar de null)
        'fabricante',              // string nullable
        'arquitectura',            // string nullable
        'descripcion',             // text nullable
        'requiere_licencia',       // boolean
        'es_antivirus',            // boolean: aplicación que se elige como antivirus del equipo
        'criticidad',
        'tipo_aplicacion',
        'ciclo_vida',
        'stack_front',
        'stack_back',
        'stack_db',
        'infraestructura',
        'mecanismo_despliegue',
        'repositorio_url',
        'estado',                  // boolean
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    protected $casts = [
        'tipo' => TipoSoftware::class,
        'requiere_licencia' => 'boolean',
        'es_antivirus' => 'boolean',
        'estado' => 'boolean',
    ];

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

    // "Microsoft Windows 11 Pro": usa nombre_mostrar si existe, si no nombre + versión
    public function getNombreCompletoAttribute(): string
    {
        return $this->nombre_mostrar ?: self::nombreParaMostrar($this->nombre, $this->version);
    }

    /** El nombre a mostrar no se escribe: es siempre nombre + versión ("Microsoft Windows 11 Pro"). */
    public static function nombreParaMostrar(?string $nombre, ?string $version): string
    {
        return (string) str(trim("{$nombre} {$version}"))->squish();
    }

    protected static function booted(): void
    {
        static::saving(fn (Software $software) => $software->nombre_mostrar = self::nombreParaMostrar($software->nombre, $software->version));
    }

    public function licencias()
    {
        return $this->hasMany(Licencia::class);
    }

    public function equipos()
    {
        return $this->belongsToMany(Equipo::class, 'equipo_software')->withPivot('licencia_id')->withTimestamps();
    }
}
