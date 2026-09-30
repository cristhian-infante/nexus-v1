<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // En qué sistemas opera cada empresa: el formulario de solicitudes solo ofrece esas
        Schema::table('empresas', function (Blueprint $table) {
            $table->boolean('aplica_siga')->default(true)->after('es_matriz');
            $table->boolean('aplica_sap')->default(false)->after('aplica_siga');
        });

        // Departamento del Active Directory (se lee al iniciar sesión con Microsoft): sugiere el
        // área al pedir una solicitud
        Schema::table('users', function (Blueprint $table) {
            $table->string('area_ad', 150)->nullable()->after('entra_ultimo_login_at');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('area_ad');
        });

        Schema::table('empresas', function (Blueprint $table) {
            $table->dropColumn(['aplica_siga', 'aplica_sap']);
        });
    }
};
