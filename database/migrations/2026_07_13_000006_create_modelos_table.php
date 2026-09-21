<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('modelos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tipo_activo_id')->constrained('tipo_activos')->cascadeOnDelete();
            $table->foreignId('fabricante_id')->constrained('fabricantes')->cascadeOnDelete();
            $table->string('nombre', 150);
            //especificaciones del modelo
            $table->string('cpu')->nullable();
            $table->unsignedInteger('ram_gb')->nullable();
            $table->unsignedInteger('disco_duro_gb')->nullable();
            $table->string('tipo_disco_duro')->nullable();
            $table->unsignedInteger('ssd_gb')->nullable();
            $table->string('gpu')->nullable();
            $table->string('motherboard')->nullable();

            $table->boolean('estado')->default(true);
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
            $table->index(['tipo_activo_id', 'fabricante_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('modelos');
    }
};