<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('checklist_seguridad', function (Blueprint $table) {
            $table->id();
            $table->foreignId('equipo_id')->unique()->constrained('equipos')->cascadeOnDelete();

            $table->boolean('bloqueo_usb')->default(false);
            $table->boolean('controles_basc')->default(false);
            $table->boolean('onedrive')->default(false);
            $table->boolean('siga')->default(false);
            $table->boolean('disco_x')->default(false);
            $table->boolean('bartender')->default(false);

            $table->timestamp('fecha_verificacion')->nullable();
            $table->unsignedBigInteger('verificado_por')->nullable();

            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
            
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('checklist_seguridad');
    }
};