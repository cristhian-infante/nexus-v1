<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('solicitudes_infra', function (Blueprint $table) {
            $table->id();
            $table->string('motivo')->nullable();

            // === Solicitante ===
            $table->foreignId('solicitante_persona_id')->nullable()->constrained('personas')->nullOnDelete();
            $table->foreignId('solicitante_user_id')->nullable()->constrained('users')->nullOnDelete();

            // === Beneficiario (puede existir o ser nuevo) ===
            $table->foreignId('beneficiario_persona_id')->nullable()->constrained('personas')->nullOnDelete();
            $table->string('beneficiario_tipo_documento')->nullable();
            $table->string('beneficiario_numero_documento')->nullable();
            $table->string('beneficiario_nombres')->nullable();
            $table->string('beneficiario_apellidos')->nullable();
            $table->string('beneficiario_correo')->nullable();
            $table->foreignId('beneficiario_empresa_id')->nullable()->constrained('empresas')->nullOnDelete();
            $table->foreignId('beneficiario_sede_id')->nullable()->constrained('sedes')->nullOnDelete();
            $table->foreignId('beneficiario_cargo_id')->nullable()->constrained('cargos')->nullOnDelete();

            // === Jerarquía COPIADA al momento de crear la solicitud ===
            $table->foreignId('jerarquia_id')->nullable()->constrained('jerarquias')->nullOnDelete()
                ->comment('Jerarquía usada como referencia al crear la solicitud');
            $table->foreignId('jefe_directo_id')->nullable()->constrained('personas')->nullOnDelete();
            $table->foreignId('gerente_id')->nullable()->constrained('personas')->nullOnDelete();
            $table->boolean('jefe_es_gerente')->default(false);

            // === Accesos ===
            $table->boolean('acceso_email')->default(false);
            $table->string('tipo_email')->nullable();
            $table->string('cuenta_email')->nullable();
            $table->text('comentarios_email')->nullable();
            $table->boolean('power_bi')->default(false);
            $table->boolean('ms_project')->default(false);
            $table->boolean('ms_visio')->default(false);
            $table->boolean('acceso_siga')->default(false);
            $table->boolean('acceso_sap')->default(false);

            // === Equipos ===
            $table->boolean('linea_movil')->default(false);
            $table->boolean('laptop')->default(false);
            $table->boolean('celular')->default(false);
            $table->boolean('impresora')->default(false);
            $table->boolean('pc')->default(false);
            $table->text('comentarios_equipos')->nullable();

            // === Primer filtro: Jefe Directo ===
            $table->foreignId('aprobador_jefe_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('vb_jefe', 30)->nullable()->comment('Aprobado/Rechazado/Pendiente');
            $table->dateTime('fecha_vb_jefe')->nullable();
            $table->text('comentarios_jefe')->nullable();

            // === Segundo filtro: Gerencia ===
            $table->foreignId('aprobador_gerencia_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('vb_gerencia', 30)->nullable()->comment('Aprobado/Rechazado/Pendiente');
            $table->dateTime('fecha_vb_gerencia')->nullable();
            $table->text('comentarios_gerencia')->nullable();

            // === Estado global ===
            $table->string('estado_aprobacion', 30)->nullable()
                ->comment('Pendiente | Aprobado_Jefe | Aprobado | Rechazado');

            $table->unsignedInteger('datos_adjuntos')->default(0);

            // === Auditoría ===
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();

            // === Índices ===
            $table->index('estado_aprobacion');
            $table->index('beneficiario_persona_id');
            $table->index(['vb_jefe', 'vb_gerencia']);
            $table->index('solicitante_persona_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('solicitudes_infra');
    }
};