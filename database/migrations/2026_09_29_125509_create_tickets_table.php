<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tickets', function (Blueprint $table) {
            $table->id();

            // Correlativo propio por grupo (TK-00001, SA-00001). El grupo se estampa al crear
            // y no se recalcula si la categoría cambia de grupo después.
            $table->string('grupo', 10);
            $table->unsignedInteger('numero');

            $table->string('titulo', 200);
            $table->text('descripcion');
            $table->string('estado', 20)->default('nuevo');
            $table->string('prioridad', 10)->default('media');

            $table->foreignId('categoria_id')->constrained('ticket_categorias')->restrictOnDelete();
            $table->foreignId('modulo_siga_id')->nullable()->constrained('modulos_siga')->restrictOnDelete();
            $table->string('actualizacion_siga', 10)->nullable();
            $table->foreignId('aplicacion_interna_id')->nullable()->constrained('aplicaciones_internas')->restrictOnDelete();

            $table->foreignId('sede_id')->nullable()->constrained('sedes')->nullOnDelete();
            $table->foreignId('equipo_id')->nullable()->constrained('equipos')->nullOnDelete();

            $table->foreignId('creador_id')->constrained('users')->restrictOnDelete();
            $table->foreignId('asignado_id')->nullable()->constrained('users')->nullOnDelete();

            $table->text('solucion')->nullable();
            $table->timestamp('resuelto_at')->nullable();
            $table->timestamp('cerrado_at')->nullable();
            $table->timestamps();

            $table->unique(['grupo', 'numero']);
            $table->index(['estado', 'prioridad']);
            $table->index(['asignado_id', 'estado']);
            $table->index('creador_id');
            $table->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tickets');
    }
};
