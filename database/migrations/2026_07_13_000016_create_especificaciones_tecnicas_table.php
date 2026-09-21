<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;


return new class extends Migration
{
    public function up(): void
    {
        Schema::create('especificaciones_tecnicas', function (Blueprint $table) {
            $table->id();
            $table->foreignId('modelo_id')->constrained('modelos')->cascadeOnDelete();
            // Hardware
            $table->string('cpu')->nullable();
            $table->unsignedInteger('ram_gb')->nullable();
            $table->unsignedInteger('disco_duro_gb')->nullable();
            $table->unsignedInteger('ssd_gb')->nullable();
            $table->string('gpu')->nullable();
            $table->string('motherboard')->nullable();            
            // Red
            $table->string('ip')->nullable();
            $table->string('mac_wifi')->nullable();
            $table->string('mac_ethernet')->nullable();            
            // Software
            $table->foreignId('sistema_operativo_id')->constrained('sistemas_operativos');
            $table->boolean('os_licenciado')->default(false);
            $table->string('nombre_pc')->nullable();
            $table->string('nombre_usuario_pc')->nullable();
            $table->string('dominio')->nullable();            
            // Conexiones
            $table->foreignId('antivirus_id')->constrained('antivirus');
            $table->string('vpn')->nullable();
            $table->string('office_version')->nullable();
            
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
            
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('especificaciones_tecnicas');
    }
};