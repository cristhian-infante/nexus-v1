<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Enlace al archivo de la factura u orden de compra (SharePoint, OneDrive, Drive o un PDF/imagen directo).
     */
    public function up(): void
    {
        Schema::table('licencias', function (Blueprint $table) {
            $table->string('documento_url', 2048)->nullable()->after('numero_documento');
        });
    }

    public function down(): void
    {
        Schema::table('licencias', function (Blueprint $table) {
            $table->dropColumn('documento_url');
        });
    }
};
