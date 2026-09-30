<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * Área de la empresa y sus aprobadores de solicitudes: primero el jefe, luego el gerente.
 *
 * @property int $id
 * @property string $nombre
 * @property int|null $padre_id
 * @property int|null $jefe_id
 * @property int|null $gerente_id
 * @property bool $estado
 */
class Area extends Model
{
    protected $table = 'areas';

    protected $fillable = ['nombre', 'padre_id', 'jefe_id', 'gerente_id', 'estado'];

    protected function casts(): array
    {
        return ['estado' => 'boolean'];
    }

    public function padre(): BelongsTo
    {
        return $this->belongsTo(Area::class, 'padre_id');
    }

    public function subareas(): HasMany
    {
        return $this->hasMany(Area::class, 'padre_id');
    }

    public function jefe(): BelongsTo
    {
        return $this->belongsTo(User::class, 'jefe_id');
    }

    public function gerente(): BelongsTo
    {
        return $this->belongsTo(User::class, 'gerente_id');
    }

    public function solicitudes(): HasMany
    {
        return $this->hasMany(Solicitud::class);
    }

    /**
     * Área que corresponde a un texto libre (p. ej. el departamento del AD), sin importar
     * mayúsculas, tildes ni signos.
     */
    public static function porNombreAproximado(?string $texto): ?self
    {
        $clave = self::normalizar($texto);
        if ($clave === '') {
            return null;
        }

        return static::where('estado', true)->get()->first(fn (Area $a) => self::normalizar($a->nombre) === $clave);
    }

    /**
     * Área con el nombre del departamento del AD, tal como viene escrito. Si no existe se crea sin
     * aprobadores, para que TI solo tenga que ponerle jefe y gerente. Una desactivada no se vuelve a crear.
     */
    public static function desdeDepartamento(?string $departamento): ?self
    {
        $nombre = str($departamento ?? '')->squish()->limit(150, '')->toString();
        if (self::normalizar($nombre) === '') {
            return null;
        }

        return static::get()->first(fn (Area $a) => self::normalizar($a->nombre) === self::normalizar($nombre))
            ?? static::create(['nombre' => $nombre]);
    }

    /**
     * Crea las áreas de todos los departamentos del AD que traen los usuarios y todavía no existen.
     *
     * @return int Cuántas áreas se crearon
     */
    public static function sincronizarConAd(): int
    {
        $antes = static::count();

        User::query()->whereNotNull('area_ad')->distinct()->pluck('area_ad')
            ->each(fn (string $departamento) => static::desdeDepartamento($departamento));

        return static::count() - $antes;
    }

    private static function normalizar(?string $texto): string
    {
        return (string) str($texto ?? '')->ascii()->lower()->replaceMatches('/[^a-z0-9]+/', ' ')->squish();
    }
}
