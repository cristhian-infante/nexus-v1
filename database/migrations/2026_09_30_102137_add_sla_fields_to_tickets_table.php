<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('tickets', function (Blueprint $table) {
            // Primer mensaje público de TI (mide cuánto tarda en contestar)
            $table->timestamp('primera_respuesta_at')->nullable()->after('asignado_id');

            // Plazos calculados al crear según la prioridad; se corren mientras el ticket espera al usuario
            $table->timestamp('vence_respuesta_at')->nullable()->after('primera_respuesta_at');
            $table->timestamp('vence_resolucion_at')->nullable()->after('vence_respuesta_at');
            // Reloj detenido: mientras espera al usuario o está resuelto/cerrado. El tiempo acumulado
            // corre los plazos, así un cambio de prioridad los recalcula sin perder las pausas.
            $table->timestamp('pausado_desde')->nullable()->after('vence_resolucion_at');
            $table->unsignedInteger('segundos_en_pausa')->default(0)->after('pausado_desde');

            // Cierre por silencio: se recuerda a los N días y se cierra a los M si nadie confirma
            $table->timestamp('recordatorio_cierre_at')->nullable()->after('cerrado_at');
            $table->boolean('cerrado_por_silencio')->default(false)->after('recordatorio_cierre_at');

            $table->index('vence_resolucion_at');
        });
    }

    public function down(): void
    {
        Schema::table('tickets', function (Blueprint $table) {
            $table->dropIndex(['vence_resolucion_at']);
            $table->dropColumn([
                'primera_respuesta_at',
                'vence_respuesta_at',
                'vence_resolucion_at',
                'pausado_desde',
                'segundos_en_pausa',
                'recordatorio_cierre_at',
                'cerrado_por_silencio',
            ]);
        });
    }
};
