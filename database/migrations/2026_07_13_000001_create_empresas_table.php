<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Empresas del grupo OceanoCorp (matriz + subsidiarias).
     * Ej: OceanoCorp, Oceano Seafood, Bluefishtrading, etc.
     */
    public function up(): void
    {
        Schema::create('empresas', function (Blueprint $table) {
            $table->id();
            $table->string('ruc', 20)->nullable()->index()->unique();
            $table->string('razon_social');
            $table->string('abreviatura', 20)->nullable(); // ej: OSF
            $table->boolean('es_matriz')->default(false);  // true solo para OceanoCorp
            $table->timestamps();
            $table->softDeletes();
            $table->boolean('estado')->default(true);            
            $table->unsignedBigInteger('creado_por')->nullable();
            $table->unsignedBigInteger('actualizado_por')->nullable();
            $table->unsignedBigInteger('eliminado_por')->nullable();
        });

        // DB::table('empresas')->insert([
        //     ['ruc' => '11111111111', 'razon_social' => 'OTROS', 'abreviatura' => 'OTROS', 'es_matriz' => false],
        //     ['ruc' => '20511271453', 'razon_social' => 'PORT LOGISTICS S.A.C.', 'abreviatura' => 'PLX', 'es_matriz' => false],
        //     ['ruc' => '20515162578', 'razon_social' => 'OCEANO FISHING SERVICES S.A.C.', 'abreviatura' => 'OFS', 'es_matriz' => false],
        //     ['ruc' => '20530168639', 'razon_social' => 'INMOBILIARIA Y CONSTRUCTORA LAS COLINAS DEL CHIPE SOCIEDAD ANONIMA CERRADA', 'abreviatura' => 'ICCC', 'es_matriz' => false],
        //     ['ruc' => '20600581768', 'razon_social' => 'OCEANO SEAFOOD S.A.', 'abreviatura' => 'OSF', 'es_matriz' => false],
        //     ['ruc' => '20601766338', 'razon_social' => 'OCEANO MARINE MARKET S.A.C.', 'abreviatura' => 'OMM', 'es_matriz' => false],
        //     ['ruc' => '20603046472', 'razon_social' => 'PESQUERA ALTAIR S.A.C.', 'abreviatura' => 'PAL', 'es_matriz' => false],
        //     ['ruc' => '20603902891', 'razon_social' => 'BLUEFISH PACIFIC S.A.C.', 'abreviatura' => 'BFPA', 'es_matriz' => false],
        //     ['ruc' => '20605018620', 'razon_social' => 'OCEANO CORPORATION S.A.', 'abreviatura' => 'OCORP', 'es_matriz' => true],
        //     ['ruc' => '20607523968', 'razon_social' => 'SUPER FOODS FREEZE DRIED S.A.C.', 'abreviatura' => 'SFF', 'es_matriz' => false],
        //     ['ruc' => '20607604721', 'razon_social' => 'OCEANO FRUITS S.A.C.', 'abreviatura' => 'OFRUT', 'es_matriz' => false],
        //     ['ruc' => '20609001276', 'razon_social' => 'BLUEFISH PERU S.A.C.', 'abreviatura' => 'BFPE', 'es_matriz' => false],
        //     ['ruc' => '20605467327', 'razon_social' => 'OCEANO FOODS S.A.C.', 'abreviatura' => 'SFP', 'es_matriz' => false],
          
            
        // ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('empresas');
    }
};
