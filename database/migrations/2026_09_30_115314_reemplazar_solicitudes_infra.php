<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * La tabla solicitudes_infra nunca se usó (el módulo respondía 503) y su diseño plano no encaja
     * con las solicitudes por bloques. Se reemplaza por `solicitudes` y sus bloques.
     *
     * Red de seguridad: si por alguna razón tiene datos, la migración se detiene en vez de borrarlos.
     */
    public function up(): void
    {
        if (! Schema::hasTable('solicitudes_infra')) {
            return;
        }

        $filas = DB::table('solicitudes_infra')->count();
        if ($filas > 0) {
            throw new RuntimeException("solicitudes_infra tiene {$filas} registros: migrarlos antes de reemplazar la tabla.");
        }

        Schema::table('asignaciones', function (Blueprint $table) {
            $table->dropConstrainedForeignId('solicitud_infra_id');
        });

        Schema::table('evidencias', function (Blueprint $table) {
            $table->dropConstrainedForeignId('solicitud_infra_id');
        });

        Schema::dropIfExists('solicitudes_infra');
    }

    /**
     * No se recrea la tabla vieja: no tenía datos ni código que la usara.
     */
    public function down(): void
    {
        //
    }
};
