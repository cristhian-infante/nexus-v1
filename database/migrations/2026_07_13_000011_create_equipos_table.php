<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('equipos', function (Blueprint $table) {
            $table->id();
            $table->string('etiqueta')->unique();
            $table->enum('estado', ['DISPONIBLE', 'ASIGNADO','RESERVADO','INOPERATIVO', 'EN_MANTENIMIENTO','EN_REPARACION','INACTIVO'])->default('DISPONIBLE');

            $table->foreignId('tipo_activo_id')->nullable()->constrained('tipo_activos')->nullOnDelete();
            $table->foreignId('fabricante_id')->nullable()->constrained('fabricantes')->nullOnDelete();
            $table->foreignId('modelo_id')->nullable()->constrained('modelos')->nullOnDelete();
            $table->foreignId('empresa_id')->nullable()->constrained('empresas')->nullOnDelete();
            $table->foreignId('sede_id')->nullable()->constrained('sedes')->nullOnDelete();
            $table->string('numero_serie')->nullable()->index();
            $table->string('color')->nullable();

            $table->string('ip')->nullable();
            $table->string('mac_wifi')->nullable();
            $table->string('mac_ethernet')->nullable();
            $table->string('nombre_pc')->nullable();
            $table->string('nombre_usuario_pc')->nullable();
            $table->string('dominio')->nullable();            
            $table->boolean('os_licenciado')->default(false);
            $table->foreignId('antivirus_id')->nullable()->constrained('antivirus')->nullOnDelete();
            $table->enum('vpn',['Wireguard','Otro'])->nullable();
            $table->enum('tipo_acceso_remoto', ['Anydesk','Rustdesk','Teamviewer','Otro'])->nullable();// el proveedor del servicio de acceso remoto
            $table->string('codigo_acceso_remoto')->nullable();// para ingresar el codigo del any o rustdesk       
            $table->foreignId('sistema_operativo_id')->nullable()->constrained('sistemas_operativos')->nullOnDelete();     
            $table->date('ultimo_mantenimiento')->nullable();
            $table->text('notas_condicion')->nullable();
            $table->string('motivo_baja')->nullable();

            $table->index(['tipo_activo_id', 'fabricante_id', 'modelo_id']);
            $table->index('estado');

            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();


            $table->index(['estado', 'tipo_activo_id']);
            $table->index(['empresa_id', 'estado']);
            $table->index(['modelo_id', 'fabricante_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('equipos');
    }
};