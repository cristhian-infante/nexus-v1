<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sedes', function (Blueprint $table) {
            $table->id();
            $table->string('nombre')->unique();       // ej: "Planta ABC", "Lima"
            $table->string('localidad')->nullable();
            $table->string('pais')->nullable();
            $table->timestamps();
            $table->softDeletes();
            $table->boolean('estado')->default(true);
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
        });

        // DB::table('sedes')->insert([
        //     ['nombre' => 'Planta Matarani', 'localidad' => 'Sur', 'pais' => 'Perú', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Almacén Fripusa', 'localidad' => 'Norte', 'pais' => 'Perú', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Muelle Cólan', 'localidad' => 'Norte', 'pais' => 'Perú', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Planta ABC', 'localidad' => 'Norte', 'pais' => 'Perú', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Planta Altair', 'localidad' => 'Norte', 'pais' => 'Perú', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Planta Cetus', 'localidad' => 'Norte', 'pais' => 'Perú', 'estado' => false, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Oficina Piura (Colinas)', 'localidad' => 'Norte', 'pais' => 'Perú', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Oficina Piura (PLX)', 'localidad' => 'Norte', 'pais' => 'Perú', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Planta Frinor', 'localidad' => 'Norte', 'pais' => 'Perú', 'estado' => false, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Tienda Piura', 'localidad' => 'Norte', 'pais' => 'Perú', 'estado' => false, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Almacén Trapiche', 'localidad' => 'Centro', 'pais' => 'Perú', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Muelle PDP', 'localidad' => 'Centro', 'pais' => 'Perú', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Oficina Callao', 'localidad' => 'Centro', 'pais' => 'Perú', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Oficina Surco', 'localidad' => 'Centro', 'pais' => 'Perú', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Planta Diamante', 'localidad' => 'Centro', 'pais' => 'Perú', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Planta PDP', 'localidad' => 'Centro', 'pais' => 'Perú', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ]);

    }

    public function down(): void
    {
        Schema::dropIfExists('sedes');
    }
};
