<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CompraDocumento extends Model
{

    protected $table = 'compra_documentos';

    protected $fillable = [
        'compra_id',
        'url',
    ];
    public $timestamps = false;

    public function compra(): BelongsTo
    {
        return $this->belongsTo(Compra::class);
    }
}
