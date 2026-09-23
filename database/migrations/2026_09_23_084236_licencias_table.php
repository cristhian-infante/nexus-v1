<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('licencias', function (Blueprint $table) {
            $table->id();
            $table->foreignId('software_id')->constrained('software')->restrictOnDelete();
            $table->string('tipo_licencia', 30);              // perpetua | suscripcion | oem | volumen | gratuita
            $table->text('clave')->nullable();                // cifrada (text porque el cifrado alarga el valor)
            $table->unsignedInteger('cantidad_puestos')->default(1);
            $table->string('proveedor', 150)->nullable();
            $table->string('numero_documento', 50)->nullable(); // factura u orden de compra
            $table->decimal('costo', 12, 2)->nullable();
            $table->char('moneda', 3)->nullable();            // PEN, USD
            $table->date('fecha_adquisicion')->nullable();
            $table->date('fecha_inicio')->nullable();
            $table->date('fecha_vencimiento')->nullable();    // NULL = no vence (perpetua)
            $table->text('observaciones')->nullable();
            $table->boolean('estado')->default(true);
            $table->timestamps();
            $table->softDeletes();

            $table->foreignId('creado_por')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('actualizado_por')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('eliminado_por')->nullable()->constrained('users')->nullOnDelete();

            $table->index('fecha_vencimiento');               // para reportes de "por vencer"
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('licencias');
    }
};
