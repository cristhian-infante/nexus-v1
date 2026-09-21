<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('fabricantes', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 100);
            $table->boolean('estado')->default(true);
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
        });

        // Datos iniciales
        // DB::table('fabricantes')->insert([
        //     ['nombre' => 'Alcatel',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Antryx',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'APC',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Apple',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Asus',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Avatec',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Canon',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Cybertel',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Dataone',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Dell',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'ECS',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Epson',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Halion',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Honor',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'HP',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Huawei',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Kyocera',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Lenovo',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'LG',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Motorola',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Otros',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Samsung',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Sony',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Teros',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Toshiba',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['nombre' => 'Otro',  'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('fabricantes');
    }
};