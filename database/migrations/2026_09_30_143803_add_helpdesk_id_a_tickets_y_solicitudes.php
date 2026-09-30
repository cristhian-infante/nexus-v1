<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Id de origen en el helpdesk (Django) de lo importado con helpdesk:importar. Hace la
     * importación idempotente (lo ya traído se salta) y deja rastro de dónde vino cada registro.
     */
    public function up(): void
    {
        Schema::table('tickets', function (Blueprint $table) {
            $table->unsignedBigInteger('helpdesk_id')->nullable()->unique()->after('id');
        });

        Schema::table('solicitudes', function (Blueprint $table) {
            $table->unsignedBigInteger('helpdesk_id')->nullable()->unique()->after('id');
        });
    }

    public function down(): void
    {
        Schema::table('solicitudes', function (Blueprint $table) {
            $table->dropUnique(['helpdesk_id']);
            $table->dropColumn('helpdesk_id');
        });

        Schema::table('tickets', function (Blueprint $table) {
            $table->dropUnique(['helpdesk_id']);
            $table->dropColumn('helpdesk_id');
        });
    }
};
