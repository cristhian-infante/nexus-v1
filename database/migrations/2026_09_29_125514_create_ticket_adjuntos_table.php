<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ticket_adjuntos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('ticket_id')->constrained('tickets')->cascadeOnDelete();
            // Nulo = adjunto del reporte original; si no, va debajo de ese comentario
            $table->foreignId('comentario_id')->nullable()->constrained('ticket_comentarios')->cascadeOnDelete();
            $table->foreignId('subido_por')->constrained('users')->restrictOnDelete();
            $table->string('ruta');
            $table->string('nombre_original');
            $table->string('mime', 150)->nullable();
            $table->unsignedInteger('tamano');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ticket_adjuntos');
    }
};
