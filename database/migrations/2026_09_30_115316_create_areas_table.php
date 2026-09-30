<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Áreas de la empresa y quién aprueba las solicitudes de su gente: primero el jefe, luego el
     * gerente. Sin jefe (o si es el mismo gerente) la solicitud va directo al gerente.
     */
    public function up(): void
    {
        Schema::create('areas', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 150)->unique();
            $table->foreignId('padre_id')->nullable()->constrained('areas')->nullOnDelete();
            $table->foreignId('jefe_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('gerente_id')->nullable()->constrained('users')->nullOnDelete();
            $table->boolean('estado')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('areas');
    }
};
