<?php

use App\Models\Equipo;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Database\Seeders\DataFinalSeeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

test('con equipos registrados, db:seed solo agrega permisos y no toca datos ni roles', function () {
    Equipo::create(['etiqueta' => 'OSF-LAP-0001']);
    $usuario = User::factory()->create();
    $rol = Role::create(['name' => 'Rol a medida']);
    $usuario->assignRole($rol);

    $this->seed(DatabaseSeeder::class);

    expect(Equipo::where('etiqueta', 'OSF-LAP-0001')->exists())->toBeTrue()
        ->and($usuario->fresh()->hasRole('Rol a medida'))->toBeTrue()
        ->and(Permission::where('name', 'inventario.equipos.editar')->exists())->toBeTrue();
});

test('DataFinalSeeder no vacía el inventario en producción', function () {
    Equipo::create(['etiqueta' => 'OSF-LAP-0001']);
    app()->detectEnvironment(fn () => 'production');

    app(DataFinalSeeder::class)->run();

    expect(Equipo::count())->toBe(1);
});
