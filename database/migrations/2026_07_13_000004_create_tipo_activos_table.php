<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tipo_activos', function (Blueprint $table) {
            $table->id();
            $table->string('abreviatura')->nullable()->unique();
            $table->string('nombre', 100);
            $table->text('descripcion')->nullable();
            $table->boolean('estado')->default(true);
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
        });

        // DB::table('tipo_activos')->insert([
        //     ['abreviatura' => 'TLF', 'nombre' => 'Smartphone', 'descripcion' => 'Smartphone', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['abreviatura' => 'MOD', 'nombre' => 'Módem', 'descripcion' => 'Módem', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['abreviatura' => 'LAP', 'nombre' => 'Laptop', 'descripcion' => 'Laptop', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['abreviatura' => 'IMP', 'nombre' => 'Impresora', 'descripcion' => 'Impresora', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['abreviatura' => 'PC', 'nombre' => 'PC', 'descripcion' => 'PC', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['abreviatura' => 'SER', 'nombre' => 'Servidor', 'descripcion' => 'Servidor', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['abreviatura' => 'MON', 'nombre' => 'Monitor', 'descripcion' => 'Monitor', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['abreviatura' => 'ACC', 'nombre' => 'Accesorio', 'descripcion' => 'Accesorio', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['abreviatura' => 'TAB', 'nombre' => 'Tableta', 'descripcion' => 'Tableta', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['abreviatura' => 'UPS', 'nombre' => 'UPS', 'descripcion' => 'UPS', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['abreviatura' => 'TV', 'nombre' => 'Television', 'descripcion' => 'Television', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        //     ['abreviatura' => 'Otr', 'nombre' => 'Otros', 'descripcion' => 'otros', 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ]);

    }

    public function down(): void
    {
        Schema::dropIfExists('tipo_activos');
    }
};