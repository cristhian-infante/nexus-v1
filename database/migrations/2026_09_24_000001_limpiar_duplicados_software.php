<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * 1. Normaliza versiones "N/A" a '' (el catálogo usa '' para "sin versión").
 * 2. Une registros duplicados (mismo tipo, nombre, versión y arquitectura) en el de menor id,
 *    reapuntando equipo_software y licencias.
 * 3. Recrea el índice único con NULLS NOT DISTINCT: en PostgreSQL dos arquitecturas NULL
 *    se consideraban distintas y por eso se colaron los duplicados.
 */
return new class extends Migration
{
    private const VERSIONES_VACIAS = ['N/A', 'n/a', 'NA', '-'];

    public function up(): void
    {
        DB::transaction(function () {
            DB::table('software')
                ->whereIn(DB::raw('TRIM(version)'), self::VERSIONES_VACIAS)
                ->update(['version' => '']);

            $grupos = DB::table('software')
                ->select('tipo', 'nombre', 'version', 'arquitectura', DB::raw('MIN(id) AS conservar'))
                ->groupBy('tipo', 'nombre', 'version', 'arquitectura')
                ->havingRaw('COUNT(*) > 1')
                ->get();

            foreach ($grupos as $grupo) {
                $duplicados = DB::table('software')
                    ->where('tipo', $grupo->tipo)
                    ->where('nombre', $grupo->nombre)
                    ->where('version', $grupo->version)
                    ->where(fn ($q) => $grupo->arquitectura === null
                        ? $q->whereNull('arquitectura')
                        : $q->where('arquitectura', $grupo->arquitectura))
                    ->where('id', '<>', $grupo->conservar)
                    ->pluck('id');

                foreach ($duplicados as $duplicadoId) {
                    // Si el equipo ya tiene el registro que se conserva, la fila duplicada sobra
                    DB::table('equipo_software')
                        ->where('software_id', $duplicadoId)
                        ->whereIn('equipo_id', DB::table('equipo_software')
                            ->select('equipo_id')
                            ->where('software_id', $grupo->conservar))
                        ->delete();

                    DB::table('equipo_software')
                        ->where('software_id', $duplicadoId)
                        ->update(['software_id' => $grupo->conservar]);

                    DB::table('licencias')
                        ->where('software_id', $duplicadoId)
                        ->update(['software_id' => $grupo->conservar]);

                    DB::table('software')->where('id', $duplicadoId)->delete();
                }
            }
        });

        // nullsNotDistinct() solo lo aplica PostgreSQL; otros motores (SQLite en los tests) lo ignoran
        Schema::table('software', function (Blueprint $table) {
            $table->dropUnique(['tipo', 'nombre', 'version', 'arquitectura']);
            $table->unique(['tipo', 'nombre', 'version', 'arquitectura'])->nullsNotDistinct();
        });
    }

    public function down(): void
    {
        // Los registros unidos no se pueden separar de nuevo; solo se restaura el índice original
        Schema::table('software', function (Blueprint $table) {
            $table->dropUnique(['tipo', 'nombre', 'version', 'arquitectura']);
            $table->unique(['tipo', 'nombre', 'version', 'arquitectura']);
        });
    }
};
