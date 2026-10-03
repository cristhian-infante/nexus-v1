<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Bloque: equipos de cómputo y telefonía.
 *
 * @property bool $laptop
 * @property bool $pc
 * @property bool $impresora
 * @property bool $tablet
 * @property bool $otros
 * @property string $telefonia
 * @property string|null $detalle
 */
class SolicitudEquipo extends Model
{
    public const EQUIPOS = ['laptop' => 'Laptop', 'pc' => 'PC', 'impresora' => 'Impresora', 'tablet' => 'Tablet', 'otros' => 'Otros'];

    public const TELEFONIA = ['ninguna' => 'No necesita', 'solo_linea' => 'Solo línea móvil', 'linea_y_equipo' => 'Línea móvil + celular'];

    public $timestamps = false;

    protected $table = 'solicitud_equipos';

    protected $fillable = ['solicitud_id', 'laptop', 'pc', 'impresora', 'tablet', 'otros', 'telefonia', 'detalle'];

    protected function casts(): array
    {
        return ['laptop' => 'boolean', 'pc' => 'boolean', 'impresora' => 'boolean', 'tablet' => 'boolean', 'otros' => 'boolean'];
    }

    public function solicitud(): BelongsTo
    {
        return $this->belongsTo(Solicitud::class);
    }

    /** ¿Pide algo que se entrega como equipo del inventario? (la línea móvil sola no lo es) */
    public function pideEquiposFisicos(): bool
    {
        return collect(array_keys(self::EQUIPOS))->contains(fn (string $campo) => (bool) $this->{$campo})
            || $this->telefonia === 'linea_y_equipo';
    }

    /**
     * @return list<string>
     */
    public function elegidos(): array
    {
        $items = array_values(array_filter(self::EQUIPOS, fn (string $etiqueta, string $campo) => $this->{$campo}, ARRAY_FILTER_USE_BOTH));
        if ($this->telefonia !== 'ninguna') {
            $items[] = self::TELEFONIA[$this->telefonia] ?? $this->telefonia;
        }

        return $items;
    }
}
