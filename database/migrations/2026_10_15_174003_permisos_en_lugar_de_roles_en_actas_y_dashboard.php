<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\PermissionRegistrar;

/**
 * El dashboard y las actas preguntaban por nombres de rol fijos en el código: renombrar un rol en
 * Roles los rompía sin aviso. Ahora usan permisos, que esta migración da a los mismos roles de antes:
 * - dashboard.ver-inventario-global (nuevo): los roles que veían el inventario global.
 * - inventario.actas.ver-todas: los roles que podían abrir cualquier acta (antes por nombre).
 */
return new class extends Migration
{
    /** @var array<string, list<string>> permiso => roles que lo reciben */
    private array $permisos = [
        'dashboard.ver-inventario-global' => [
            'Super Administrador', 'Administrador', 'Gerente TI', 'Jefe TI',
            'Coordinador Infraestructura', 'Analista Infraestructura', 'Asistente Infraestructura',
        ],
        'inventario.actas.ver-todas' => [
            'Super Administrador', 'Administrador', 'Gerente TI', 'Jefe TI',
            'Coordinador Infraestructura', 'Analista Infraestructura',
        ],
    ];

    public function up(): void
    {
        $tablas = config('permission.table_names');

        foreach ($this->permisos as $permiso => $roles) {
            $permisoId = DB::table($tablas['permissions'])->where('name', $permiso)->where('guard_name', 'web')->value('id')
                ?? DB::table($tablas['permissions'])->insertGetId(['name' => $permiso, 'guard_name' => 'web', 'created_at' => now(), 'updated_at' => now()]);

            $roleIds = DB::table($tablas['roles'])->whereIn('name', $roles)->where('guard_name', 'web')->pluck('id');
            foreach ($roleIds as $roleId) {
                DB::table($tablas['role_has_permissions'])->insertOrIgnore(['permission_id' => $permisoId, 'role_id' => $roleId]);
            }
        }

        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }

    public function down(): void
    {
        // inventario.actas.ver-todas ya existía: solo se quita el permiso nuevo
        DB::table(config('permission.table_names.permissions'))->where('name', 'dashboard.ver-inventario-global')->delete();

        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }
};
