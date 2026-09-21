<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('jerarquias', function (Blueprint $table) {
            $table->id();
            // === Persona a la que aplica esta jerarquía ===
            $table->foreignId('persona_id')->constrained('personas')->cascadeOnDelete();

            // === Aprobadores ===
            $table->foreignId('jefe_directo_id')->nullable()->constrained('personas')->nullOnDelete();
            $table->foreignId('gerente_id')->nullable()->constrained('personas')->nullOnDelete();
            $table->boolean('jefe_es_gerente')->default(false)
                  ->comment('true cuando jefe_directo y gerente son la misma persona');

            // === Contexto (opcional pero útil si hay varios módulos) ===
            $table->foreignId('empresa_id')->nullable()->constrained('empresas')->nullOnDelete();
            $table->foreignId('sede_id')->nullable()->constrained('sedes')->nullOnDelete();
            $table->string('tipo_flujo', 50)->nullable()
                  ->comment('Ej: infraestructura, compras, vacaciones. Null = general');

            // === Vigencia ===
            $table->date('vigente_desde')->nullable();
            $table->date('vigente_hasta')->nullable();
            $table->boolean('activo')->default(true);

            // === Auditoría ===
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();

            // === Índices ===
            $table->index(['persona_id', 'activo']);
            $table->index(['persona_id', 'tipo_flujo', 'activo']);
            $table->index('jefe_directo_id');
            $table->index('gerente_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('jerarquias');
    }
};
