<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * El software de cada equipo ahora vive en equipo_software (catálogo único "software").
 * Se eliminan:
 *   - equipos.antivirus_id y equipos.sistema_operativo_id
 *   - especificaciones_tecnicas (vacía y sin uso; tenía FK a las tablas antiguas)
 *   - antivirus y sistemas_operativos
 *
 * down() recrea la estructura, pero NO los datos.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::dropIfExists('especificaciones_tecnicas');

        Schema::table('equipos', function (Blueprint $table) {
            $table->dropConstrainedForeignId('antivirus_id');
            $table->dropConstrainedForeignId('sistema_operativo_id');
        });

        Schema::dropIfExists('antivirus');
        Schema::dropIfExists('sistemas_operativos');
    }

    public function down(): void
    {
        Schema::create('sistemas_operativos', function (Blueprint $table) {
            $table->id();
            $table->string('nombre_mostrar', 100);
            $table->string('nombre', 100);
            $table->string('version', 50)->nullable();
            $table->text('descripcion')->nullable();
            $table->boolean('estado')->default(true);
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
            $table->unique(['nombre', 'version']);
        });

        Schema::create('antivirus', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 100);
            $table->string('version', 50)->nullable();
            $table->boolean('estado')->default(true);
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
        });

        Schema::table('equipos', function (Blueprint $table) {
            $table->foreignId('antivirus_id')->nullable()->constrained('antivirus')->nullOnDelete();
            $table->foreignId('sistema_operativo_id')->nullable()->constrained('sistemas_operativos')->nullOnDelete();
        });

        Schema::create('especificaciones_tecnicas', function (Blueprint $table) {
            $table->id();
            $table->foreignId('modelo_id')->constrained('modelos')->cascadeOnDelete();
            $table->string('cpu')->nullable();
            $table->unsignedInteger('ram_gb')->nullable();
            $table->unsignedInteger('disco_duro_gb')->nullable();
            $table->unsignedInteger('ssd_gb')->nullable();
            $table->string('gpu')->nullable();
            $table->string('motherboard')->nullable();
            $table->string('ip')->nullable();
            $table->string('mac_wifi')->nullable();
            $table->string('mac_ethernet')->nullable();
            $table->foreignId('sistema_operativo_id')->constrained('sistemas_operativos');
            $table->boolean('os_licenciado')->default(false);
            $table->string('nombre_pc')->nullable();
            $table->string('nombre_usuario_pc')->nullable();
            $table->string('dominio')->nullable();
            $table->foreignId('antivirus_id')->constrained('antivirus');
            $table->string('vpn')->nullable();
            $table->string('office_version')->nullable();
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
        });
    }
};
