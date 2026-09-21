<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use App\Models\Equipo;

class ChecklistSeguridad extends Model
{
    use SoftDeletes;

    protected $table = 'checklist_seguridad';

    protected $fillable = [
        'equipo_id',
        'bloqueo_usb',
        'controles_basc',
        'onedrive',
        'siga',
        'disco_x',
        'bartender',
        'fecha_verificacion',
        'verificado_por',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    protected $casts = [
        'bloqueo_usb'        => 'boolean',
        'controles_basc'     => 'boolean',
        'onedrive'           => 'boolean',
        'siga'               => 'boolean',
        'disco_x'            => 'boolean',
        'bartender'          => 'boolean',
        'fecha_verificacion' => 'datetime',
    ];

    public function equipo(): BelongsTo
    {
        return $this->belongsTo(Equipo::class);
    }

    public function verificador(): BelongsTo
    {
        return $this->belongsTo(User::class, 'verificado_por');
    }

    public function creadoPor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'creado_por');
    }

    public function actualizadoPor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'actualizado_por');
    }
}