<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tipo_cambio', function (Blueprint $table) {
            $table->id();
            $table->date('fecha');
            $table->decimal('compra', 8, 4)->nullable();
            $table->decimal('venta', 8, 4)->nullable();
            $table->boolean('estado')->default(true);
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
            $table->index('fecha');
            $table->index(['compra', 'venta']);
        });

        Schema::create('compras', function (Blueprint $table) {
            $table->id();

            $table->string('numero_documento')->unique();
            $table->enum('tipo_compra', ['COMPRA', 'ALQUILER'])->default('COMPRA');
            $table->date('fecha_compra');

            // Texto libre: el proveedor externo no siempre es una de tus empresas registradas.
            $table->string('proveedor');
            $table->string('proveedor_contacto')->nullable();
            $table->string('proveedor_telefono')->nullable();

            $table->enum('moneda', ['PEN', 'USD'])->default('PEN');
            $table->decimal('subtotal', 12, 2)->nullable();
            $table->decimal('igv', 12, 2)->nullable();
            $table->decimal('total', 12, 2)->nullable();
            $table->foreignId('tipo_cambio_id')->nullable()->constrained('tipo_cambio');

            $table->text('condiciones_garantia')->nullable();        

            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();

            $table->index('numero_documento');
            $table->index('fecha_compra');
            $table->index('proveedor');
        });

        Schema::create('compra_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('compra_id')->constrained('compras')->cascadeOnDelete();
            $table->foreignId('equipo_id')->constrained('equipos')->cascadeOnDelete();
            $table->foreignId('empresa_id')->constrained('empresas');
            $table->decimal('precio_compra_soles', 12, 2)->nullable();
            $table->decimal('precio_compra_dolares', 12, 2)->nullable();
            $table->decimal('precio_alquiler_soles', 12, 2)->nullable();
            $table->decimal('precio_alquiler_dolares', 12, 2)->nullable();
            $table->integer('garantia_meses')->nullable();
            $table->text('observaciones')->nullable();
            $table->timestamps();
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();

            $table->unique(['compra_id', 'equipo_id']);
            $table->index('empresa_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('compra_items');
        Schema::dropIfExists('compras');
        Schema::dropIfExists('tipo_cambio');
    }
};