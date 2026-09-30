<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Registro inmutable de cada cambio. usuario_id nulo = lo hizo el sistema (p. ej. cierre automático).
     */
    public function up(): void
    {
        Schema::create('ticket_historial', function (Blueprint $table) {
            $table->id();
            $table->foreignId('ticket_id')->constrained('tickets')->cascadeOnDelete();
            $table->foreignId('usuario_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('campo', 50);
            $table->string('valor_anterior', 200)->nullable();
            $table->string('valor_nuevo', 200)->nullable();
            $table->timestamp('created_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ticket_historial');
    }
};
