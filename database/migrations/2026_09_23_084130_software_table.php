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
        Schema::create('software', function (Blueprint $table) {
            $table->id();
            $table->string('tipo', 30);                       // sistema_operativo | antivirus | aplicacion
            $table->string('nombre', 100);                    // "Windows"
            $table->string('nombre_mostrar', 150)->nullable(); // "Windows 11 Pro 64 bits"
            $table->string('version', 50)->default('');       // '' en vez de NULL (ver nota del índice único)
            $table->string('fabricante', 100)->nullable();    // Microsoft, ESET, Adobe...
            $table->string('arquitectura', 10)->nullable();   // x64, x86, arm64
            $table->text('descripcion')->nullable();
            $table->boolean('requiere_licencia')->default(false);
            $table->boolean('estado')->default(true);
            $table->timestamps();
            $table->softDeletes();

            $table->foreignId('creado_por')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('actualizado_por')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('eliminado_por')->nullable()->constrained('users')->nullOnDelete();

            $table->unique(['tipo', 'nombre', 'version', 'arquitectura'])->nullsNotDistinct(); // NULL = NULL (solo PostgreSQL)
            $table->index(['tipo', 'estado']);                // el front casi siempre filtrará por tipo
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('software');
    }
};
