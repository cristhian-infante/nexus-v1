<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Aplicaciones web y móviles desarrolladas en la empresa (no confundir con el software instalado
     * en los equipos). El responsable es quien atiende sus tickets.
     */
    public function up(): void
    {
        Schema::create('aplicaciones_internas', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 100)->unique();
            $table->string('descripcion', 200)->nullable();
            $table->string('plataforma', 10)->default('web'); // web | movil | ambas
            $table->foreignId('responsable_id')->nullable()->constrained('users')->nullOnDelete();
            $table->unsignedSmallInteger('orden')->default(0);
            $table->boolean('estado')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('aplicaciones_internas');
    }
};
