<?php

use App\Models\Acta;
use App\Models\User;
use App\Policies\ActaPolicy;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

test('la migración da los permisos nuevos a los mismos roles que antes estaban fijos en el código', function () {
    $jefe = Role::create(['name' => 'Jefe TI', 'guard_name' => 'web']);
    $asistente = Role::create(['name' => 'Asistente Infraestructura', 'guard_name' => 'web']);
    $empleado = Role::create(['name' => 'Empleado', 'guard_name' => 'web']);

    $migracion = require database_path('migrations/2026_10_15_174003_permisos_en_lugar_de_roles_en_actas_y_dashboard.php');
    $migracion->up();
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    expect($jefe->fresh()->hasPermissionTo('dashboard.ver-inventario-global'))->toBeTrue()
        ->and($jefe->fresh()->hasPermissionTo('inventario.actas.ver-todas'))->toBeTrue()
        ->and($asistente->fresh()->hasPermissionTo('dashboard.ver-inventario-global'))->toBeTrue()
        ->and($asistente->fresh()->hasPermissionTo('inventario.actas.ver-todas'))->toBeFalse()
        ->and($empleado->fresh()->hasPermissionTo('dashboard.ver-inventario-global'))->toBeFalse();
});

test('cualquier acta la abre quien tiene el permiso de ver todas, sin importar el nombre de su rol', function () {
    $ti = User::factory()->create();
    Role::create(['name' => 'Rol renombrado', 'guard_name' => 'web'])->givePermissionTo('inventario.actas.ver-todas');
    $ti->assignRole('Rol renombrado');
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $acta = new Acta;

    expect((new ActaPolicy)->view($ti, $acta))->toBeTrue()
        ->and((new ActaPolicy)->view(User::factory()->create(), $acta))->toBeFalse();
});
