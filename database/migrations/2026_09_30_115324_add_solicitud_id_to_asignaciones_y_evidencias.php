<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Una asignación de equipo (y su acta) puede nacer de una solicitud: TI la vincula al atenderla.
     */
    public function up(): void
    {
        Schema::table('asignaciones', function (Blueprint $table) {
            $table->foreignId('solicitud_id')->nullable()->after('id')->constrained('solicitudes')->nullOnDelete();
        });

        Schema::table('evidencias', function (Blueprint $table) {
            $table->foreignId('solicitud_id')->nullable()->after('id')->constrained('solicitudes')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('evidencias', function (Blueprint $table) {
            $table->dropConstrainedForeignId('solicitud_id');
        });

        Schema::table('asignaciones', function (Blueprint $table) {
            $table->dropConstrainedForeignId('solicitud_id');
        });
    }
};
