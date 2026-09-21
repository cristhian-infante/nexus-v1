<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Mantenimiento extends Model
{
    use HasFactory, SoftDeletes;

    /**
     * Los atributos que se pueden asignar masivamente.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'equipo_id',
        'fecha_mantenimiento',
        'tipo',
        'descripcion',
        'acciones_realizadas',
        'repuestos_utilizados',
        'proximo_mantenimiento',
        'costo_mantenimiento',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    /**
     * Los atributos que deben ser casteados a tipos nativos.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'fecha_mantenimiento' => 'date',
        'proximo_mantenimiento' => 'date',
        'costo_mantenimiento' => 'decimal:2',
        'equipo_id' => 'integer',
        'creado_por' => 'integer',
        'actualizado_por' => 'integer',
        'eliminado_por' => 'integer',
    ];

    /**
     * Relación: Un mantenimiento pertenece a un equipo.
     */
    public function equipo()
    {
        return $this->belongsTo(Equipo::class);
    }

    /**
     * Relación: Usuario que creó el registro.
     */
    public function creador()
    {
        return $this->belongsTo(User::class, 'creado_por');
    }

    /**
     * Relación: Usuario que actualizó el registro.
     */
    public function actualizador()
    {
        return $this->belongsTo(User::class, 'actualizado_por');
    }

    /**
     * Relación: Usuario que eliminó el registro (Soft Delete).
     */
    public function eliminador()
    {
        return $this->belongsTo(User::class, 'eliminado_por');
    }

    /**
     * Scope: Filtrar por tipo de mantenimiento.
     */
    public function scopeDeTipo($query, $tipo)
    {
        return $query->where('tipo', $tipo);
    }

    /**
     * Scope: Filtrar por rango de fechas.
     */
    public function scopeEntreFechas($query, $inicio, $fin)
    {
        return $query->whereBetween('fecha_mantenimiento', [$inicio, $fin]);
    }
}