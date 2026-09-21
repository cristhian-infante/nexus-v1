<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('asignaciones', function (Blueprint $table) {
            $table->id();
            $table->foreignId('solicitud_infra_id')->nullable()->constrained('solicitudes_infra')->nullOnDelete();
            $table->foreignId('equipo_id')->nullable()->constrained('equipos')->nullOnDelete();
            $table->foreignId('persona_id')->nullable()->constrained('personas')->nullOnDelete();
            $table->dateTime('fecha_asignacion');
            $table->foreignId('entregado_por')->nullable()->constrained('users')->nullOnDelete();
            $table->string('motivo_asignacion', 30)->nullable();
            $table->dateTime('fecha_devolucion')->nullable();
            $table->dateTime('fecha_devolucion_estimada')->nullable(); // Fecha estimada/prometida
            $table->foreignId('recibido_por')->nullable()->constrained('users')->nullOnDelete();
            $table->string('motivo_devolucion', 30)->nullable();
            $table->text('observaciones')->nullable();
            $table->decimal('precio_reposicion', 12, 2)->nullable()->comment('Precio a cobrar si el usuario pierde o daña el equipo');
            $table->enum('moneda_reposicion', ['PEN', 'USD'])->default('PEN')->comment('Moneda del precio de reposición');
            $table->enum('tipo_asignacion', [
                'SOLICITUD_INFRA',      // Solicitud de infraestructura
                'CAMBIO_EQUIPO',        // Cambio por daño/actualización
                'PRESTAMO_TEMPORAL',    // Préstamo temporal
                'ASIGNACION_DIRECTA'    // Asignación directa sin solicitud
            ])->nullable();
            

            // Encadena esta asignación con la que reemplaza (ej. cambio por falla).
            // Permite reconstruir el historial equipo A -> equipo B -> equipo C
            // sin depender de que exista una solicitud_infra de por medio.
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
            $table->index(['equipo_id', 'fecha_devolucion']);
            $table->index(['persona_id', 'fecha_devolucion']);
            $table->index('fecha_asignacion');
            $table->index('entregado_por');
            $table->index('recibido_por');
        });

        // Garantiza a nivel de BD que un equipo no puede tener dos asignaciones
        // "activas" (sin devolver) al mismo tiempo. Esto no se puede expresar
        // con el Schema Builder porque es un índice único PARCIAL (con WHERE).
        DB::statement(
            'CREATE UNIQUE INDEX asignaciones_equipo_activo_unique
             ON asignaciones (equipo_id)
             WHERE fecha_devolucion IS NULL AND deleted_at IS NULL'
        );
    }

    public function down(): void
    {
        DB::statement('DROP INDEX IF EXISTS asignaciones_equipo_activo_unique');
        Schema::dropIfExists('asignaciones');
    }
};