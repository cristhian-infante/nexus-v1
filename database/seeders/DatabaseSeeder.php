<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Instalación con datos (p. ej. el servidor con RUN_SEEDERS=true): solo lo aditivo.
        // RolesSeeder sincroniza (borraría los permisos editados en Roles), DataFinalSeeder vacía
        // equipos, asignaciones y usuarios, y AsignarRolesUsuariosSeeder pisa los roles de cada usuario.
        if (DB::table('equipos')->exists()) {
            $this->command?->warn('La base ya tiene equipos: solo se crean los permisos que falten (PermisosSeeder y TicketsSeeder).');
            $this->call(PermisosSeeder::class);
            $this->call(TicketsSeeder::class);

            return;
        }

        // Primero los seeders de permisos y roles (no se truncan)
        $this->call(PermisosSeeder::class);
        $this->call(RolesSeeder::class);
        // Mesa de ayuda (aditivo: va después de RolesSeeder, que sincroniza y quitaría estos permisos)
        $this->call(TicketsSeeder::class);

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
            $sql = <<<'SQL'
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
