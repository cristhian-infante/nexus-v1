<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Un equipo puede atenderse por varias herramientas remotas (AnyDesk, RustDesk…), cada una con su
 * código: pasan de dos columnas sueltas a una lista [{herramienta, codigo}]. Los datos actuales se
 * conservan como el primer elemento de la lista.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('equipos', function (Blueprint $table) {
            $table->json('accesos_remotos')->nullable()->after('vpn');
        });

        DB::table('equipos')
            ->where(fn ($q) => $q->whereNotNull('tipo_acceso_remoto')->orWhereNotNull('codigo_acceso_remoto'))
            ->orderBy('id')
            ->select('id', 'tipo_acceso_remoto', 'codigo_acceso_remoto')
            ->each(function (object $equipo) {
                DB::table('equipos')->where('id', $equipo->id)->update(['accesos_remotos' => json_encode([[
                    'herramienta' => $equipo->tipo_acceso_remoto ?? 'Otro',
                    'codigo' => (string) $equipo->codigo_acceso_remoto,
                ]])]);
            });

        Schema::table('equipos', function (Blueprint $table) {
            $table->dropColumn(['tipo_acceso_remoto', 'codigo_acceso_remoto']);
        });
    }

    public function down(): void
    {
        Schema::table('equipos', function (Blueprint $table) {
            $table->string('tipo_acceso_remoto')->nullable()->after('vpn');
            $table->string('codigo_acceso_remoto')->nullable()->after('tipo_acceso_remoto');
        });

        DB::table('equipos')->whereNotNull('accesos_remotos')->orderBy('id')->select('id', 'accesos_remotos')
            ->each(function (object $equipo) {
                $primero = json_decode($equipo->accesos_remotos, true)[0] ?? null;
                DB::table('equipos')->where('id', $equipo->id)->update([
                    'tipo_acceso_remoto' => $primero['herramienta'] ?? null,
                    'codigo_acceso_remoto' => $primero['codigo'] ?? null,
                ]);
            });

        Schema::table('equipos', function (Blueprint $table) {
            $table->dropColumn('accesos_remotos');
        });
    }
};
