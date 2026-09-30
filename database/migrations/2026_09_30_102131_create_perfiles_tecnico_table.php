<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Cobertura de cada técnico para la asignación automática: si está disponible (vacaciones,
     * licencia), qué zonas cubre y qué categorías atiende.
     */
    public function up(): void
    {
        Schema::create('perfiles_tecnico', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained('users')->cascadeOnDelete();
            $table->boolean('disponible')->default(true);
            $table->timestamps();
        });

        Schema::create('perfil_tecnico_zona', function (Blueprint $table) {
            $table->foreignId('perfil_tecnico_id')->constrained('perfiles_tecnico')->cascadeOnDelete();
            $table->foreignId('zona_id')->constrained('zonas')->cascadeOnDelete();
            $table->primary(['perfil_tecnico_id', 'zona_id']);
        });

        Schema::create('perfil_tecnico_categoria', function (Blueprint $table) {
            $table->foreignId('perfil_tecnico_id')->constrained('perfiles_tecnico')->cascadeOnDelete();
            $table->foreignId('categoria_id')->constrained('ticket_categorias')->cascadeOnDelete();
            $table->primary(['perfil_tecnico_id', 'categoria_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('perfil_tecnico_categoria');
        Schema::dropIfExists('perfil_tecnico_zona');
        Schema::dropIfExists('perfiles_tecnico');
    }
};
