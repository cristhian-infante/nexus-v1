<?php

use App\Models\Licencia;
use App\Models\Software;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    $permisos = ['ver', 'crear', 'editar', 'eliminar', 'ver-papelera', 'restaurar', 'eliminar-definitivo', 'cambiar-estado', 'ver-clave'];
    foreach ($permisos as $accion) {
        Permission::create(['name' => "inventario.licencias.{$accion}", 'guard_name' => 'web']);
    }

    $this->admin = User::factory()->create();
    $this->admin->givePermissionTo(array_map(fn ($a) => "inventario.licencias.{$a}", $permisos));
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $this->software = Software::create([
        'tipo' => 'sistema_operativo',
        'nombre' => 'Microsoft Windows',
        'version' => '11 Pro',
        'requiere_licencia' => true,
        'estado' => true,
    ]);
});

test('el listado de licencias carga con resumen, opciones y sin exponer la clave', function () {
    Licencia::create([
        'software_id' => $this->software->id,
        'tipo_licencia' => 'volumen',
        'cantidad_puestos' => 50,
        'clave' => 'CLAVE-SECRETA-123',
    ]);

    $this->actingAs($this->admin)
        ->get(route('licencias.index'))
        ->assertOk()
        ->assertDontSee('CLAVE-SECRETA-123')
        ->assertInertia(fn ($page) => $page
            ->component('software/licencias/Index')
            ->has('licencias.data', 1)
            ->where('licencias.data.0.tiene_clave', true)
            ->missing('licencias.data.0.clave')
            ->where('resumen.sin_vencimiento', 1)
            ->has('softwareOpciones', 1)
            ->has('tiposLicencia', 5));
});

test('registrar una licencia guarda la clave cifrada', function () {
    $this->actingAs($this->admin)
        ->post(route('licencias.store'), [
            'software_id' => $this->software->id,
            'tipo_licencia' => 'perpetua',
            'cantidad_puestos' => 10,
            'clave' => 'ABCDE-12345',
        ])
        ->assertRedirect();

    $licencia = Licencia::sole();
    expect($licencia->clave)->toBe('ABCDE-12345')
        ->and(DB::table('licencias')->value('clave'))->not->toContain('ABCDE-12345');
});

test('la licencia guarda el enlace al archivo de la factura y lo envía al listado', function () {
    $enlace = 'https://oceanoseafood.sharepoint.com/:b:/s/TI/EQabc123?e=xyz';

    $this->actingAs($this->admin)
        ->post(route('licencias.store'), [
            'software_id' => $this->software->id,
            'tipo_licencia' => 'perpetua',
            'cantidad_puestos' => 1,
            'numero_documento' => 'F001-2345',
            'documento_url' => $enlace,
        ])
        ->assertSessionHasNoErrors();

    expect(Licencia::sole()->documento_url)->toBe($enlace);

    $this->actingAs($this->admin)
        ->get(route('licencias.index'))
        ->assertInertia(fn ($page) => $page->where('licencias.data.0.documento_url', $enlace));
});

test('el enlace al archivo debe ser una URL http o https', function (string $enlace) {
    $this->actingAs($this->admin)
        ->post(route('licencias.store'), [
            'software_id' => $this->software->id,
            'tipo_licencia' => 'perpetua',
            'cantidad_puestos' => 1,
            'documento_url' => $enlace,
        ])
        ->assertSessionHasErrors('documento_url');
})->with(['javascript:alert(1)', 'factura.pdf', 'ftp://servidor/factura.pdf']);

test('una suscripción sin fecha de vencimiento es rechazada', function () {
    $this->actingAs($this->admin)
        ->post(route('licencias.store'), [
            'software_id' => $this->software->id,
            'tipo_licencia' => 'suscripcion',
            'cantidad_puestos' => 5,
        ])
        ->assertSessionHasErrors('fecha_vencimiento');
});

test('ver la clave requiere el permiso ver-clave', function () {
    $licencia = Licencia::create([
        'software_id' => $this->software->id,
        'tipo_licencia' => 'volumen',
        'cantidad_puestos' => 5,
        'clave' => 'SOLO-ADMIN',
    ]);

    $this->actingAs($this->admin)
        ->getJson(route('licencias.clave', $licencia))
        ->assertOk()
        ->assertJson(['clave' => 'SOLO-ADMIN']);

    $sinPermiso = User::factory()->create();
    $sinPermiso->givePermissionTo('inventario.licencias.ver');

    $this->actingAs($sinPermiso)
        ->getJson(route('licencias.clave', $licencia))
        ->assertForbidden();
});
