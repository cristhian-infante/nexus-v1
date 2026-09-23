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
        Schema::create('equipo_software', function (Blueprint $table) {
            $table->id();
            $table->foreignId('equipo_id')->constrained('equipos')->cascadeOnDelete();
            $table->foreignId('software_id')->constrained('software')->restrictOnDelete();
            $table->foreignId('licencia_id')->nullable()->constrained('licencias')->nullOnDelete();
            $table->date('fecha_instalacion')->nullable();
            $table->softDeletes();
            $table->timestamps();

            $table->unique(['equipo_id', 'software_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('equipo_software');
    }
};
