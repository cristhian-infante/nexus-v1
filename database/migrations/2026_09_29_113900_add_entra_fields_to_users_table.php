<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Vínculo con Microsoft Entra ID.
     *
     * entra_object_id: identificador inmutable de la cuenta en Entra (el correo puede cambiar).
     * password nullable: las cuentas que entran con Microsoft no tienen contraseña local.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('entra_object_id', 36)->nullable()->unique()->after('email');
            $table->timestamp('entra_ultimo_login_at')->nullable()->after('entra_object_id');
            $table->string('password')->nullable()->change();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropUnique(['entra_object_id']);
            $table->dropColumn(['entra_object_id', 'entra_ultimo_login_at']);
            $table->string('password')->nullable(false)->change();
        });
    }
};
