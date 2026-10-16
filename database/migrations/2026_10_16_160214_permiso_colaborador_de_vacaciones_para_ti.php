<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\PermissionRegistrar;

/**
 * Solo al personal de TI se le registran vacaciones en Nexus: el formulario lista a los usuarios
 * con operaciones.vacaciones.colaborador, que se da a los roles de TI (ajustable en Roles).
 */
return new class extends Migration
{
    private const PERMISO = 'operaciones.vacaciones.colaborador';

    /** Los de administración también, como en RolesSeeder (que les da todos los permisos) */
    private const ROLES_TI = [
        'Super Administrador', 'Administrador', 'Gerente TI', 'Jefe TI', 'Coordinador Infraestructura', 'Coordinador Desarrollo',
        'Analista Infraestructura', 'Asistente Infraestructura', 'Desarrollador',
    ];

    public function up(): void
    {
        $tablas = config('permission.table_names');

        $permisoId = DB::table($tablas['permissions'])->where('name', self::PERMISO)->where('guard_name', 'web')->value('id')
            ?? DB::table($tablas['permissions'])->insertGetId(['name' => self::PERMISO, 'guard_name' => 'web', 'created_at' => now(), 'updated_at' => now()]);

        foreach (DB::table($tablas['roles'])->whereIn('name', self::ROLES_TI)->where('guard_name', 'web')->pluck('id') as $roleId) {
            DB::table($tablas['role_has_permissions'])->insertOrIgnore(['permission_id' => $permisoId, 'role_id' => $roleId]);
        }

        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }

    public function down(): void
    {
        DB::table(config('permission.table_names.permissions'))->where('name', self::PERMISO)->delete();

        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }
};
