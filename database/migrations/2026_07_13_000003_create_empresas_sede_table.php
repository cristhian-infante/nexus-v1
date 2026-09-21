<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('empresa_sede', function (Blueprint $table) {
            $table->id();
            $table->foreignId('empresa_id')->constrained('empresas')->cascadeOnDelete();
            $table->foreignId('sede_id')->nullable()->constrained('sedes')->nullOnDelete();
            $table->timestamps();
            $table->softDeletes();
            $table->boolean('estado')->default(true);
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
        });

        // DB::table('empresa_sede')->insert([
        // ['empresa_id' => 2, 'sede_id' => 7, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 2, 'sede_id' => 10, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 2, 'sede_id' => 11, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 4, 'sede_id' => 6, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 5, 'sede_id' => 1, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 5, 'sede_id' => 2, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 5, 'sede_id' => 3, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 5, 'sede_id' => 4, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 5, 'sede_id' => 5, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 5, 'sede_id' => 8, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 5, 'sede_id' => 9, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 5, 'sede_id' => 12, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 5, 'sede_id' => 13, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 7, 'sede_id' => 1, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 7, 'sede_id' => 2, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 7, 'sede_id' => 3, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 7, 'sede_id' => 4, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 7, 'sede_id' => 5, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 7, 'sede_id' => 8, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 7, 'sede_id' => 9, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 7, 'sede_id' => 12, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ['empresa_id' => 7, 'sede_id' => 13, 'estado' => true, 'created_at' => now(), 'updated_at' => now()],
        // ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('empresa_sede');
    }
};
