<?php

use App\Models\User;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    foreach (['seguridad.roles.ver', 'seguridad.roles.crear', 'seguridad.roles.editar', 'seguridad.roles.eliminar', 'inventario.equipos.ver', 'inventario.licencias.ver'] as $nombre) {
        Permission::create(['name' => $nombre, 'guard_name' => 'web']);
    }

    $this->admin = User::factory()->create();
    $this->admin->givePermissionTo(['seguridad.roles.ver', 'seguridad.roles.crear', 'seguridad.roles.editar', 'seguridad.roles.eliminar']);

    app(PermissionRegistrar::class)->forgetCachedPermissions();
});

test('un administrador puede actualizar el nombre y los permisos de un rol', function () {
    $rol = Role::create(['name' => 'Jefe TI', 'guard_name' => 'web']);
    $rol->givePermissionTo('inventario.equipos.ver');

    $permisos = Permission::whereIn('name', ['inventario.equipos.ver', 'inventario.licencias.ver'])->pluck('id')->all();

    $this->actingAs($this->admin)
        ->put(route('seguridad.roles.update', $rol), ['name' => 'Jefe de TI', 'permissions' => $permisos])
        ->assertRedirect(route('seguridad.roles.index'));

    $rol->refresh();
    expect($rol->name)->toBe('Jefe de TI')
        ->and($rol->permissions->pluck('name')->sort()->values()->all())
        ->toBe(['inventario.equipos.ver', 'inventario.licencias.ver']);
});

test('un administrador puede quitar todos los permisos de un rol', function () {
    $rol = Role::create(['name' => 'Empleado', 'guard_name' => 'web']);
    $rol->givePermissionTo('inventario.equipos.ver');

    $this->actingAs($this->admin)
        ->put(route('seguridad.roles.update', $rol), ['name' => 'Empleado', 'permissions' => []])
        ->assertRedirect(route('seguridad.roles.index'));

    expect($rol->refresh()->permissions)->toBeEmpty();
});

test('actualizar un rol como petición de Inertia redirige con 303 al listado', function () {
    $rol = Role::create(['name' => 'Analista', 'guard_name' => 'web']);

    $this->actingAs($this->admin)
        ->withHeaders(['X-Inertia' => 'true', 'X-Requested-With' => 'XMLHttpRequest'])
        ->put(route('seguridad.roles.update', $rol), ['name' => 'Analista', 'permissions' => []])
        ->assertStatus(303)
        ->assertRedirect(route('seguridad.roles.index'));
});

test('no se puede asignar un permiso inexistente', function () {
    $rol = Role::create(['name' => 'Soporte', 'guard_name' => 'web']);

    $this->actingAs($this->admin)
        ->put(route('seguridad.roles.update', $rol), ['name' => 'Soporte', 'permissions' => [999999]])
        ->assertSessionHasErrors('permissions.0');
});

test('un usuario sin permiso de edición no puede modificar roles', function () {
    $rol = Role::create(['name' => 'Coordinador', 'guard_name' => 'web']);
    $usuario = User::factory()->create();

    $this->actingAs($usuario)
        ->put(route('seguridad.roles.update', $rol), ['name' => 'Otro', 'permissions' => []])
        ->assertForbidden();

    expect($rol->refresh()->name)->toBe('Coordinador');
});

test('el listado de roles carga con los permisos disponibles', function () {
    Role::create(['name' => 'Jefe TI', 'guard_name' => 'web']);

    $this->actingAs($this->admin)
        ->get(route('seguridad.roles.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('seguridad/roles/index')
            ->has('roles.data', 1)
            // 6 del test + los que crean las migraciones: inventario.equipos.vender,
            // dashboard.ver-inventario-global, inventario.actas.ver-todas y
            // operaciones.vacaciones.colaborador
            ->has('permisosDisponibles', 10));
});

test('abrir la URL de un rol con GET responde 405 porque solo acepta PUT y DELETE', function () {
    $rol = Role::create(['name' => 'Jefe TI', 'guard_name' => 'web']);

    $this->actingAs($this->admin)
        ->get('/seguridad/roles/'.$rol->id)
        ->assertStatus(405);
});
