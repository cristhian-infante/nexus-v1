<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Cuándo se avisó que el ticket venció (tickets:avisar-vencidos): se avisa una sola vez por
     * vencimiento, no cada 15 minutos. Se limpia si el plazo se corre (pausa, cambio de prioridad).
     */
    public function up(): void
    {
        Schema::table('tickets', function (Blueprint $table) {
            $table->timestamp('aviso_vencimiento_at')->nullable()->after('segundos_en_pausa');
        });
    }

    public function down(): void
    {
        Schema::table('tickets', function (Blueprint $table) {
            $table->dropColumn('aviso_vencimiento_at');
        });
    }
};
