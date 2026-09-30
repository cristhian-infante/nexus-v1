<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Solicitud de accesos y equipos (RQ-00001). Lo pedido va en tablas de bloques (correo, SIGA,
     * SAP, IA, equipos); aquí queda quién, para quién y el recorrido de aprobación y atención.
     */
    public function up(): void
    {
        Schema::create('solicitudes', function (Blueprint $table) {
            $table->id();
            // Número propio (no el id) para poder migrar los RQ del helpdesk conservando su número
            $table->unsignedInteger('numero')->unique();

            $table->foreignId('solicitante_id')->constrained('users')->restrictOnDelete();
            $table->string('para_quien', 20)->default('para_mi'); // para_mi | ingreso_nuevo

            // Datos de la persona: copia al momento de pedir (pueden cambiar después)
            $table->string('persona_nombre', 150);
            $table->date('fecha_ingreso')->nullable();
            $table->string('documento', 20)->nullable();
            $table->string('cargo', 150)->nullable();
            $table->foreignId('empresa_id')->nullable()->constrained('empresas')->nullOnDelete();
            $table->foreignId('area_id')->nullable()->constrained('areas')->nullOnDelete();
            $table->foreignId('sede_id')->nullable()->constrained('sedes')->nullOnDelete();
            $table->string('supervisor', 150)->nullable();
            $table->string('contacto', 150)->nullable();
            $table->string('canal_notificacion', 10)->default('teams'); // teams | correo

            $table->string('estado', 20)->default('pend_jefe');

            // Aprobación en dos niveles (los aprobadores se copian del área al crear)
            $table->foreignId('jefe_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('aprobada_jefe_at')->nullable();
            $table->foreignId('gerente_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('aprobada_gerente_at')->nullable();
            // La pidió el propio gerente del área: no hay a quién preguntar (se deja constancia aparte)
            $table->boolean('autoaprobada')->default(false);

            $table->foreignId('rechazada_por')->nullable()->constrained('users')->nullOnDelete();
            $table->text('motivo_rechazo')->nullable();

            // Atención de TI
            $table->foreignId('atendido_por')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('en_atencion_at')->nullable();
            $table->timestamp('completada_at')->nullable();
            $table->text('notas_atencion')->nullable();

            $table->timestamps();

            $table->index('estado');
            $table->index(['jefe_id', 'estado']);
            $table->index(['gerente_id', 'estado']);
        });

        Schema::create('solicitud_historial', function (Blueprint $table) {
            $table->id();
            $table->foreignId('solicitud_id')->constrained('solicitudes')->cascadeOnDelete();
            $table->foreignId('usuario_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('accion', 30);
            $table->text('detalle')->nullable();
            $table->timestamp('created_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('solicitud_historial');
        Schema::dropIfExists('solicitudes');
    }
};
