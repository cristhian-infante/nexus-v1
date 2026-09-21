<?php

namespace App\Traits;

use App\Models\User;
use Illuminate\Support\Facades\Auth;

trait HasAudit
{
    public static function bootHasAudit()
    {
        static::creating(function ($model) {
            if (auth()->check()) {
                $model->creado_por = auth()->id();
            }
        });

        static::updating(function ($model) {
            if (auth()->check()) {
                $model->actualizado_por = auth()->id();
            }
        });

        static::deleting(function ($model) {
            if (auth()->check()) {
                $model->eliminado_por = auth()->id();
                $model->save();
            }
        });
    }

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
}