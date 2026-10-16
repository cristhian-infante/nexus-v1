<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Vacaciones de los colaboradores: quien tiene operaciones.vacaciones.crear las registra, el
 * colaborador sube su formato en Excel y quien las registró lo revisa y firma. El estado
 * avanza solo con las fechas (ver EstadoVacacion y vacaciones:actualizar-estados).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('vacaciones', function (Blueprint $table) {
            $table->id();
            // "2026-40": año y semana ISO de la fecha de inicio (se repite entre colaboradores)
            $table->string('codigo', 10)->index();
            $table->foreignId('user_id')->constrained('users')->restrictOnDelete()
                ->comment('Colaborador que sale de vacaciones');
            $table->date('fecha_inicio');
            $table->date('fecha_fin');
            $table->unsignedSmallInteger('dias');
            $table->string('estado', 20)->default('creado')->index();
            $table->text('observaciones')->nullable();

            // Formato que sube el colaborador y la versión firmada (disco privado)
            $table->string('formato_ruta')->nullable();
            $table->string('formato_nombre')->nullable();
            $table->timestamp('formato_subido_at')->nullable();
            $table->string('formato_firmado_ruta')->nullable();
            $table->foreignId('firmado_por')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('firmado_at')->nullable();

            // Observación al devolver el formato, o motivo de la anulación
            $table->text('motivo')->nullable();

            $table->foreignId('creado_por')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('actualizado_por')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['user_id', 'fecha_inicio']);
            $table->index(['estado', 'fecha_inicio']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('vacaciones');
    }
};
