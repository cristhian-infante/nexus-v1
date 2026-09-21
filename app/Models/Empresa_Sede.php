<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use App\Models\Empresa;
use App\Models\Sede;

class EmpresaSede extends Model
{
    protected $fillable = ['empresa_id', 'sede_id'];
    protected $table = 'empresas_sede';
    public function empresa(): BelongsTo { return $this->belongsTo(Empresa::class); }
    public function sede(): BelongsTo { return $this->belongsTo(Sede::class); }
}
