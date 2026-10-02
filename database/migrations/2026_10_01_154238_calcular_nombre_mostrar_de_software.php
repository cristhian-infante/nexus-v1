<?php

use App\Models\Software;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * El nombre a mostrar deja de escribirse a mano: es siempre nombre + versión.
 * Se recalcula el de los registros que ya existen (también los de la papelera).
 */
return new class extends Migration
{
    public function up(): void
    {
        DB::table('software')->orderBy('id')->select('id', 'nombre', 'version')->each(function (object $software) {
            DB::table('software')->where('id', $software->id)->update([
                'nombre_mostrar' => Software::nombreParaMostrar($software->nombre, $software->version),
            ]);
        });
    }

    public function down(): void
    {
        // No hay vuelta atrás: los nombres escritos a mano no se guardaron en otro lado
    }
};
