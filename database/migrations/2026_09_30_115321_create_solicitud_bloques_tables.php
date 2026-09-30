<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Bloques de una solicitud (cada uno opcional, uno por solicitud), igual que en el helpdesk.
     * Van en tablas propias y no en JSON para poder contar y reportar ("cuántos piden Copilot").
     */
    public function up(): void
    {
        Schema::create('solicitud_correos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('solicitud_id')->unique()->constrained('solicitudes')->cascadeOnDelete();
            $table->string('tipo', 10)->default('personal'); // personal | generica
            $table->json('licencias')->nullable();           // power_bi, project, visio
            $table->text('detalle')->nullable();
        });

        Schema::create('solicitud_sigas', function (Blueprint $table) {
            $table->id();
            $table->foreignId('solicitud_id')->unique()->constrained('solicitudes')->cascadeOnDelete();
            $table->text('detalle')->nullable();
        });

        Schema::create('solicitud_siga_empresa', function (Blueprint $table) {
            $table->foreignId('solicitud_siga_id')->constrained('solicitud_sigas')->cascadeOnDelete();
            $table->foreignId('empresa_id')->constrained('empresas')->cascadeOnDelete();
            $table->primary(['solicitud_siga_id', 'empresa_id']);
        });

        // Un módulo de SIGA por fila con su nivel de permiso: es lo que TI (o la API de SIGA) aplica
        Schema::create('solicitud_siga_accesos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('solicitud_siga_id')->constrained('solicitud_sigas')->cascadeOnDelete();
            $table->foreignId('modulo_siga_id')->constrained('modulos_siga')->restrictOnDelete();
            $table->string('permiso', 12); // creacion | edicion | eliminacion | lectura
            $table->unique(['solicitud_siga_id', 'modulo_siga_id']);
        });

        Schema::create('solicitud_saps', function (Blueprint $table) {
            $table->id();
            $table->foreignId('solicitud_id')->unique()->constrained('solicitudes')->cascadeOnDelete();
            $table->string('modo', 10)->default('lectura'); // lectura | escritura (menor privilegio por defecto)
            $table->text('detalle')->nullable();
        });

        Schema::create('solicitud_sap_empresa', function (Blueprint $table) {
            $table->foreignId('solicitud_sap_id')->constrained('solicitud_saps')->cascadeOnDelete();
            $table->foreignId('empresa_id')->constrained('empresas')->cascadeOnDelete();
            $table->primary(['solicitud_sap_id', 'empresa_id']);
        });

        Schema::create('solicitud_ias', function (Blueprint $table) {
            $table->id();
            $table->foreignId('solicitud_id')->unique()->constrained('solicitudes')->cascadeOnDelete();
            $table->boolean('claude')->default(false);
            $table->boolean('chatgpt')->default(false);
            $table->boolean('gemini')->default(false);
            $table->boolean('copilot')->default(false);
            $table->text('detalle')->nullable();
        });

        Schema::create('solicitud_equipos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('solicitud_id')->unique()->constrained('solicitudes')->cascadeOnDelete();
            $table->boolean('laptop')->default(false);
            $table->boolean('pc')->default(false);
            $table->boolean('impresora')->default(false);
            $table->boolean('tablet')->default(false);
            $table->boolean('otros')->default(false);
            $table->string('telefonia', 15)->default('ninguna'); // ninguna | solo_linea | linea_y_equipo
            $table->text('detalle')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('solicitud_equipos');
        Schema::dropIfExists('solicitud_ias');
        Schema::dropIfExists('solicitud_sap_empresa');
        Schema::dropIfExists('solicitud_saps');
        Schema::dropIfExists('solicitud_siga_accesos');
        Schema::dropIfExists('solicitud_siga_empresa');
        Schema::dropIfExists('solicitud_sigas');
        Schema::dropIfExists('solicitud_correos');
    }
};
