<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Tiempos máximos por prioridad: primera respuesta de TI y resolución (horas corridas).
     */
    public function up(): void
    {
        Schema::create('ticket_slas', function (Blueprint $table) {
            $table->id();
            $table->string('prioridad', 10)->unique(); // App\Enums\PrioridadTicket
            $table->unsignedSmallInteger('horas_respuesta');
            $table->unsignedSmallInteger('horas_resolucion');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ticket_slas');
    }
};
