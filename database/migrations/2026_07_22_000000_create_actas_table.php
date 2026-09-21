<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('actas', function (Blueprint $table) {
            $table->id();
            // === Relación principal ===
            $table->foreignId('asignacion_id')
                ->constrained('asignaciones')
                ->cascadeOnDelete();

            // === Identificación del documento ===
            $table->enum('tipo_documento', ['ENTREGA', 'DEVOLUCION']);
            $table->string('codigo_documento', 30)->unique(); // ej: OSFCMP0366
            $table->unsignedInteger('version')->default(1);   // v1, v2 si se rechaza

            // === Estado del flujo ===
            $table->enum('estado_aprobacion', ['PENDIENTE', 'APROBADO', 'RECHAZADO'])
                ->default('PENDIENTE');

            // === Snapshot de datos al momento de crear el acta ===
            $table->json('snapshot_datos')->nullable()
                ->comment('Datos del equipo, specs, empresa, sede, etc.');
            $table->json('checklist_configuracion')->nullable()
                ->comment('Solo para ENTREGA: usuario_admin, vpn, office, siga, antivirus');

            // === Observaciones ===
            $table->text('observaciones_admin')->nullable()
                ->comment('Lo que escribe el admin al asignar');
            $table->text('observaciones_usuario')->nullable()
                ->comment('Lo que escribe el usuario al aprobar');

            // === Rechazo ===
            $table->text('motivo_rechazo')->nullable();
            $table->foreignId('rechazado_por')->nullable()
                ->constrained('users')->nullOnDelete();
            $table->dateTime('fecha_rechazo')->nullable();

            // === Datos específicos de DEVOLUCIÓN ===
            $table->string('motivo_devolucion', 100)->nullable();
            $table->enum('estado_fisico_equipo', ['BUENO', 'REGULAR', 'DAÑADO'])->nullable();
            $table->json('accesorios_devueltos')->nullable()
                ->comment('Array: ["cargador", "funda", "mouse"]');

            // === Aprobación ===
            $table->foreignId('aprobado_por')->nullable()
                ->constrained('users')->nullOnDelete();
            $table->dateTime('fecha_aprobacion')->nullable();

            // === Integridad ===
            $table->string('hash_documento', 64)->nullable()
                ->comment('SHA-256 generado al aprobar');
            $table->string('url_pdf')->nullable();

            // === Encadenamiento de versiones ===
            $table->foreignId('acta_anterior_id')->nullable()
                ->constrained('actas')->nullOnDelete()
                ->comment('Si esta acta reemplaza a una rechazada');

            // === Auditoría ===
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();

            // === Índices ===
            $table->index('asignacion_id');
            $table->index('tipo_documento');
            $table->index('estado_aprobacion');
            $table->index('codigo_documento');
            $table->index(['asignacion_id', 'tipo_documento', 'version']);
            $table->index('acta_anterior_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('actas');
    }
};
