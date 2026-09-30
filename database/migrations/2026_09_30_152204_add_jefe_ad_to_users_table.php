<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Jefe inmediato según el Active Directory (relación "Manager" de Entra), leído al iniciar sesión
     * con Microsoft. Se muestra en las solicitudes "para mí", igual que en el helpdesk.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('jefe_ad_nombre', 150)->nullable()->after('area_ad');
            $table->string('jefe_ad_correo', 150)->nullable()->after('jefe_ad_nombre');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['jefe_ad_nombre', 'jefe_ad_correo']);
        });
    }
};
