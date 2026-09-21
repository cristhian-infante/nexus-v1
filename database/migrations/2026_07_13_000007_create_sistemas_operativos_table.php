<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sistemas_operativos', function (Blueprint $table) {
            $table->id();
            $table->string('nombre_mostrar', 100);
            $table->string('nombre', 100);
            $table->string('version', 50)->nullable();
            $table->text('descripcion')->nullable();
            $table->boolean('estado')->default(true);
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
            $table->unique(['nombre', 'version']);
        });

        // // Datos iniciales
        // DB::table('sistemas_operativos')->insert([
        //     ['nombre' => 'Microsoft Windows', 'version' => '10 Pro', 'descripcion' => 'Microsoft Windows 10 Pro', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Microsoft Windows', 'version' => '11 Pro', 'descripcion' => 'Microsoft Windows 11 Pro', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Ubuntu', 'version' => '26.04 LTS', 'descripcion' => 'Linux Ubuntu 26.04 LTS', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Android', 'version' => '16', 'descripcion' => 'Android 16', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('sistemas_operativos');
    }
};