<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('antivirus', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 100);
            $table->string('version', 50)->nullable();
            $table->boolean('estado')->default(true);
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
        });

        // Datos iniciales
        // DB::table('antivirus')->insert([
        //     ['nombre' => 'shopos','version'=> '2026.2.1.3.0', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],           
        // ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('antivirus');
    }
};