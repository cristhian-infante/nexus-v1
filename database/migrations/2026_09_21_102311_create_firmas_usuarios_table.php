<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('firmas_usuarios', function (Blueprint $table) {
            $table->id();

            // Relación con el usuario
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();

            // Datos de la firma
            $table->string('ruta_imagen');                       // firmas_usuarios/archivo.png
            $table->string('nombre_mostrar');                    // "LUIS VELASQUEZ BELLO"
            $table->string('cargo')->nullable();                 // "Jefe de TI"
            $table->string('email_contacto')->nullable();        // ✅ NUEVA
            $table->text('notas')->nullable();                   // ✅ NUEVA

            // Estado
            $table->boolean('activo')->default(true);

            // Auditoría
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();

            // Índices
            $table->index(['user_id', 'activo']);
            $table->index('deleted_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('firmas_usuarios');
    }
};