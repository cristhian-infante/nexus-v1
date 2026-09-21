<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB; 
use Database\Seeders\PermisosSeeder;
use Database\Seeders\RolesSeeder;
use Database\Seeders\DataFinalSeeder;
use Database\Seeders\UsuarioAdminSeeder;
use Database\Seeders\AsignarRolesUsuariosSeeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Primero los seeders de permisos y roles (no se truncan)
        $this->call(PermisosSeeder::class);
        $this->call(RolesSeeder::class);
        
        // Luego los datos
        $this->call(DataFinalSeeder::class);
        
        // Finalmente configurar el usuario admin
        $this->call(UsuarioAdminSeeder::class);
        $this->call(AsignarRolesUsuariosSeeder::class);
        // ------------------------------------------------------------------
        // CORRECCIÓN DE SECUENCIAS (PostgreSQL)
        // Ejecutamos esto al final para que el autoincremento no falle
        // después de insertar datos con IDs manuales.
        // ------------------------------------------------------------------
        if (DB::getDriverName() === 'pgsql') {
            $sql = <<<SQL
DO $$
DECLARE
    r RECORD;
BEGIN
    FOR r IN 
        SELECT 
            c.table_name, 
            pg_get_serial_sequence(c.table_name, c.column_name) AS seq_name
    FROM information_schema.columns c
    WHERE c.table_schema = 'public' 
      AND c.column_name = 'id' 
      AND c.data_type IN ('bigint', 'integer')
      AND pg_get_serial_sequence(c.table_name, c.column_name) IS NOT NULL
    LOOP
        EXECUTE format('SELECT setval(%L, (SELECT COALESCE(MAX(id), 1) FROM %I))', r.seq_name, r.table_name);
    END LOOP;
END $$;
SQL;
            DB::statement($sql);
        }
    }
}