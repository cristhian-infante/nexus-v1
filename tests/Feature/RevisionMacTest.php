<?php

use App\Models\Equipo;
use App\Models\User;
use App\Services\Inventario\Equipos\RevisionMacService;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    $this->tecnico = User::factory()->create();
    $this->tecnico->givePermissionTo(
        Permission::findOrCreate('inventario.equipos.ver'),
        Permission::findOrCreate('inventario.equipos.editar'),
    );
    app(PermissionRegistrar::class)->forgetCachedPermissions();
});

test('detecta las MAC incompletas y las repetidas entre equipos, sin importar el formato', function () {
    Equipo::create(['etiqueta' => 'OSF-LAP-0001', 'mac_wifi' => 'AA:BB:CC:DD:EE:F']);
    Equipo::create(['etiqueta' => 'OSF-LAP-0002', 'mac_wifi' => '11:22:33:44:55:66']);
    Equipo::create(['etiqueta' => 'OSF-LAP-0003', 'mac_ethernet' => '11-22-33-44-55-66']);
    Equipo::create(['etiqueta' => 'OSF-LAP-0004', 'mac_wifi' => '77:88:99:AA:BB:CC']);
    Equipo::create(['etiqueta' => 'OSF-LAP-0005', 'mac_wifi' => '77:88:99:AA:BB:CC'])->delete();

    $equipos = app(RevisionMacService::class)->equiposConProblemas()->keyBy('etiqueta');

    expect($equipos->keys()->all())->toBe(['OSF-LAP-0001', 'OSF-LAP-0002', 'OSF-LAP-0003'])
        ->and($equipos['OSF-LAP-0001']['problemas'])->toBe([['campo' => 'mac_wifi', 'tipo' => 'incompleta', 'con' => []]])
        ->and($equipos['OSF-LAP-0002']['problemas'])->toBe([['campo' => 'mac_wifi', 'tipo' => 'duplicada', 'con' => ['OSF-LAP-0003']]])
        ->and($equipos['OSF-LAP-0003']['problemas'])->toBe([['campo' => 'mac_ethernet', 'tipo' => 'duplicada', 'con' => ['OSF-LAP-0002']]]);
});

test('el listado de equipos avisa cuántos equipos tienen la MAC por corregir', function () {
    Equipo::create(['etiqueta' => 'OSF-LAP-0001', 'mac_wifi' => 'AABB']);

    $this->actingAs($this->tecnico)
        ->get(route('inventario.equipos.index'))
        ->assertInertia(fn (Assert $page) => $page->where('equiposMacPorCorregir', 1));
});

test('la revisión lista los equipos y al corregir la MAC sale de la lista', function () {
    $equipo = Equipo::create(['etiqueta' => 'OSF-LAP-0001', 'mac_wifi' => 'AABB']);

    $this->actingAs($this->tecnico)
        ->get(route('inventario.equipos.revision-mac'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('inventario/equipos/revision-mac/index')
            ->has('equipos', 1)
            ->where('equipos.0.etiqueta', 'OSF-LAP-0001'));

    $this->actingAs($this->tecnico)
        ->patch(route('inventario.equipos.mac.update', $equipo), ['mac_wifi' => 'aa-bb-cc-dd-ee-ff', 'mac_ethernet' => null])
        ->assertSessionHasNoErrors();

    expect($equipo->fresh()->mac_wifi)->toBe('AA:BB:CC:DD:EE:FF')
        ->and(app(RevisionMacService::class)->contarEquiposConProblemas())->toBe(0);
});

test('no deja guardar una MAC incompleta, repetida en otro equipo o igual en WiFi y Ethernet', function () {
    Equipo::create(['etiqueta' => 'OSF-LAP-0001', 'mac_wifi' => '11:22:33:44:55:66']);
    $equipo = Equipo::create(['etiqueta' => 'OSF-LAP-0002', 'mac_wifi' => 'AABB']);
    $corregir = fn (array $datos) => $this->actingAs($this->tecnico)->patch(route('inventario.equipos.mac.update', $equipo), $datos);

    $corregir(['mac_wifi' => 'AA:BB:CC'])->assertSessionHasErrors('mac_wifi');
    $corregir(['mac_wifi' => '112233445566'])->assertSessionHasErrors(['mac_wifi' => 'Esta MAC ya está registrada en OSF-LAP-0001.']);
    $corregir(['mac_wifi' => 'AA:BB:CC:DD:EE:FF', 'mac_ethernet' => 'AA:BB:CC:DD:EE:FF'])->assertSessionHasErrors('mac_ethernet');

    expect($equipo->fresh()->mac_wifi)->toBe('AABB');
});

test('sin permiso de editar equipos no se ve la revisión ni se corrige la MAC', function () {
    $equipo = Equipo::create(['etiqueta' => 'OSF-LAP-0001', 'mac_wifi' => 'AABB']);
    $usuario = User::factory()->create();

    $this->actingAs($usuario)->get(route('inventario.equipos.revision-mac'))->assertForbidden();
    $this->actingAs($usuario)->patch(route('inventario.equipos.mac.update', $equipo), ['mac_wifi' => 'AA:BB:CC:DD:EE:FF'])->assertForbidden();
});
