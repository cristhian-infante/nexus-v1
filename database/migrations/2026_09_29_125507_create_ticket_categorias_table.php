<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ticket_categorias', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 100)->unique();
            $table->string('descripcion')->nullable();
            $table->string('grupo', 10)->default('soporte');           // App\Enums\GrupoTicket
            $table->string('pregunta', 20)->nullable();                // App\Enums\PreguntaCategoria
            $table->string('prioridad_defecto', 10)->default('media'); // App\Enums\PrioridadTicket
            $table->string('icono', 40)->default('tag');               // nombre de ícono de lucide
            $table->unsignedSmallInteger('orden')->default(50);
            $table->boolean('estado')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ticket_categorias');
    }
};
