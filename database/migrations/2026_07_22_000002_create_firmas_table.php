<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Firmas de entrega/devolución ligadas a un acta.
     * 
     * El campo hash_snapshot sella el estado documentado (evidencias + datos
     * clave del equipo) en el momento exacto de la firma, para que sirva
     * como sustento legal ante reclamos posteriores.
     *
     * Reglas de integridad legal:
     * - Máximo una firma por (acta_id, tipo_firma): no se permiten
     *   firmas duplicadas para el mismo evento. Si una firma quedó mal
     *   (ej. archivo corrupto), se hace soft-delete de esa fila y se crea
     *   una nueva, nunca se dejan dos activas.
     * - acta_id y firmante_persona_id usan restrictOnDelete: un
     *   borrado físico del acta o de la persona NUNCA debe poder
     *   dejar una firma huérfana sin saber a qué o a quién pertenece.
     */
    public function up(): void
    {
        Schema::create('firmas', function (Blueprint $table) {
            $table->id();

            $table->foreignId('acta_id')
                ->constrained('actas')
                ->restrictOnDelete(); // nunca perder evidencia legal por un delete en cascada

            $table->foreignId('firmante_persona_id')
                ->constrained('personas')
                ->restrictOnDelete(); // igual criterio: no perder quién firmó

            $table->enum('tipo_firma', ['ENTREGA', 'DEVOLUCION']);

            $table->string('ruta_imagen_firma'); // trazo/imagen de la firma
            $table->string('hash_snapshot')->nullable(); // hash de evidencias + datos del equipo en ese momento

            $table->string('ip_origen')->nullable();
            $table->string('user_agent')->nullable();
            $table->timestamp('firmado_en');

            $table->timestamps();
            $table->softDeletes();

            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();

            // Evita firmas duplicadas del mismo tipo para la misma acta.
            $table->unique(['acta_id', 'tipo_firma']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('firmas');
    }
};