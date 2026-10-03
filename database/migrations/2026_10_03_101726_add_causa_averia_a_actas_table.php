<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Devolución por avería: de quién fue la falla y, si fue error del usuario, cuánto cuesta repararlo.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('actas', function (Blueprint $table) {
            $table->string('causa_averia', 20)->nullable()->after('accesorios_devueltos')
                ->comment('Solo si el motivo es AVERIA: FALLA_EQUIPO o ERROR_USUARIO');
            $table->decimal('costo_reparacion', 10, 2)->nullable()->after('causa_averia')
                ->comment('Solo si la avería fue por error del usuario');
            $table->string('moneda_reparacion', 3)->nullable()->after('costo_reparacion');
        });
    }

    public function down(): void
    {
        Schema::table('actas', function (Blueprint $table) {
            $table->dropColumn(['causa_averia', 'costo_reparacion', 'moneda_reparacion']);
        });
    }
};
