<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('mantenimientos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('equipo_id')->constrained('equipos')->onDelete('cascade');
            
            $table->date('fecha_mantenimiento');
            $table->enum('tipo', ['PREVENTIVO', 'CORRECTIVO', 'PREDICTIVO']);
            $table->text('descripcion');
            $table->text('acciones_realizadas')->nullable();
            $table->text('repuestos_utilizados')->nullable();
            $table->date('proximo_mantenimiento')->nullable();
            $table->decimal('costo_mantenimiento', 12, 2)->nullable();
            
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
            
            $table->index(['equipo_id', 'fecha_mantenimiento']);
            $table->index('tipo');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('mantenimientos');
    }
};