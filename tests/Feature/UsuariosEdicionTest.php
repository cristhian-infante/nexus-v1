<?php

use App\Models\User;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    foreach (['ver', 'ver-detalle', 'editar'] as $accion) {
        Permission::create(['name' => "seguridad.usuarios.{$accion}", 'guard_name' => 'web']);
    }

    $this->admin = User::factory()->create();
    $this->admin->givePermissionTo(['seguridad.usuarios.ver', 'seguridad.usuarios.ver-detalle', 'seguridad.usuarios.editar']);
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $this->usuario = User::factory()->create(['name' => 'Ana Empleada']);
});

test('el detalle del usuario trae lo que necesita el formulario de edición', function () {
    $this->actingAs($this->admin)->get(route('seguridad.usuarios.show', $this->usuario))
        ->assertInertia(fn ($page) => $page
            ->component('seguridad/usuarios/Show')
            ->has('roles')
            ->has('empresas')
            ->has('sedes')
            ->has('cargos'));
});

test('quien solo puede ver el detalle no recibe los catálogos de edición', function () {
    $lector = User::factory()->create();
    $lector->givePermissionTo('seguridad.usuarios.ver-detalle');
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $this->actingAs($lector)->get(route('seguridad.usuarios.show', $this->usuario))
        ->assertInertia(fn ($page) => $page->missing('roles'));
});

test('la ruta de edición lleva al detalle con el formulario abierto', function () {
    $this->actingAs($this->admin)->get(route('seguridad.usuarios.edit', $this->usuario))
        ->assertRedirect(route('seguridad.usuarios.show', ['usuario' => $this->usuario, 'editar' => 1]));
});

test('al guardar vuelve a la pantalla desde la que se editó', function () {
    $detalle = route('seguridad.usuarios.show', $this->usuario);

    $this->actingAs($this->admin)
        ->from($detalle)
        ->put(route('seguridad.usuarios.update', $this->usuario), [
            'name' => 'Ana Empleada',
            'email' => $this->usuario->email,
            'nombres' => 'Ana',
            'roles' => [],
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect($detalle);
});
