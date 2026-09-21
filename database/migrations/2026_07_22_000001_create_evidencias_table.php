<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Tabla de evidencias.
     * 
     * - equipo_id: Siempre apunta al equipo (relación directa)
     * - asignacion_id: Contexto (NULL para registros iniciales, ID para entregas/devoluciones)
     */
    public function up(): void
    {
        Schema::create('evidencias', function (Blueprint $table) {
            $table->id();

            // Relaciones
            $table->foreignId('equipo_id')->constrained('equipos')->onDelete('cascade');
            $table->foreignId('asignacion_id')->nullable()->constrained('asignaciones')->nullOnDelete();
            $table->foreignId('acta_id')->nullable()->constrained('actas')->nullOnDelete();
            $table->foreignId('solicitud_infra_id')->nullable()->constrained('solicitudes_infra')->nullOnDelete();
            
            // Tipo de evento
            $table->enum('tipo_evento', [
                'REGISTRO_INICIAL',
                'ENTREGA',
                'DEVOLUCION',
                'MANTENIMIENTO',
                'BAJA',
                'INSPECCION',
            ]);

            // Categoría de la foto
            $table->enum('categoria', [
                'FRONTAL',
                'TRASERA',
                'LATERAL',
                'TECLADO',
                'PANTALLA',
                'NUMERO_SERIE',
                'DEFECTO',
                'OTRO',
            ])->default('OTRO');

            // Archivo
            $table->string('disco')->default('uploads');
            $table->string('ruta_archivo');

            // Metadatos
            $table->string('nombre_original')->nullable();
            $table->string('mime_type')->nullable();
            $table->unsignedBigInteger('tamano_bytes')->nullable();
            $table->string('hash_sha256', 64)->nullable();

            // Notas
            $table->text('notas')->nullable();

            // Auditoría
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();

            // Índices
            $table->index('equipo_id');
            $table->index('asignacion_id');
            $table->index('acta_id');
            $table->index('tipo_evento');
            $table->index('categoria');
            $table->index(['equipo_id', 'tipo_evento']);
            $table->index(['asignacion_id', 'tipo_evento']);
            $table->index('hash_sha256');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('evidencias');
    }
};