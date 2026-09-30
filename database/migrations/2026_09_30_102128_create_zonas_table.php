<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Zonas de cobertura del soporte (Norte, Centro, Sur). Los técnicos cubren zonas completas, no
     * sedes sueltas: al agregar una sede basta con decir a qué zona pertenece.
     */
    public function up(): void
    {
        Schema::create('zonas', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 50)->unique();
            $table->timestamps();
        });

        Schema::table('sedes', function (Blueprint $table) {
            $table->foreignId('zona_id')->nullable()->after('pais')->constrained('zonas')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('sedes', function (Blueprint $table) {
            $table->dropConstrainedForeignId('zona_id');
        });

        Schema::dropIfExists('zonas');
    }
};
