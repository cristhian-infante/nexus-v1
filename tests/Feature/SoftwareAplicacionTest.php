<?php

use App\Models\Equipo;
use App\Models\Software;
use App\Models\User;
use App\Services\Inventario\Equipos\EquipoService;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    foreach (['sistemas-operativos', 'aplicaciones'] as $slug) {
        foreach (['ver', 'crear', 'editar'] as $accion) {
            Permission::create(['name' => "inventario.{$slug}.{$accion}", 'guard_name' => 'web']);
        }
    }

    $this->admin = User::factory()->create();
    $this->admin->givePermissionTo(Permission::pluck('name')->all());
    app(PermissionRegistrar::class)->forgetCachedPermissions();
});

function aplicacion(array $datos = []): Software
{
    return Software::create(['tipo' => 'aplicacion', 'nombre' => 'App', 'version' => '', 'estado' => true, ...$datos]);
}

test('una aplicación guarda su ficha completa y se puede marcar como antivirus', function () {
    $this->actingAs($this->admin)->post(route('software.store', 'aplicaciones'), [
        'nombre' => 'Sophos Endpoint',
        'es_antivirus' => true,
        'criticidad' => 'mision_critica',
        'tipo_aplicacion' => 'saas',
        'ciclo_vida' => 'en_produccion',
        'stack_front' => 'React 19',
        'stack_back' => 'Laravel 13',
        'stack_db' => 'PostgreSQL 16',
        'infraestructura' => 'azure',
        'mecanismo_despliegue' => 'docker_compose',
        'repositorio_url' => 'https://gitlab.osf.pe/ti/nexus',
    ])->assertSessionHasNoErrors();

    expect(Software::sole())
        ->tipo->value->toBe('aplicacion')
        ->es_antivirus->toBeTrue()
        ->criticidad->toBe('mision_critica')
        ->infraestructura->toBe('azure')
        ->repositorio_url->toBe('https://gitlab.osf.pe/ti/nexus');
});

test('la ficha solo acepta valores de sus listas y un repositorio con URL completa', function () {
    $this->actingAs($this->admin)->post(route('software.store', 'aplicaciones'), [
        'nombre' => 'SIGA',
        'criticidad' => 'urgente',
        'infraestructura' => 'mi-servidor',
        'repositorio_url' => 'gitlab/siga',
    ])->assertSessionHasErrors(['criticidad', 'infraestructura', 'repositorio_url']);
});

test('los sistemas operativos no guardan campos de la ficha de aplicación', function () {
    $this->actingAs($this->admin)->post(route('software.store', 'sistemas-operativos'), [
        'nombre' => 'Microsoft Windows',
        'es_antivirus' => true,
        'criticidad' => 'alta',
    ])->assertSessionHasNoErrors();

    expect(Software::sole())->es_antivirus->toBeFalse()->criticidad->toBeNull();
});

test('ya no existe la pantalla de antivirus y aplicaciones envía las listas de la ficha', function () {
    $this->actingAs($this->admin)->get('/software/antivirus')->assertNotFound();

    $this->actingAs($this->admin)->get(route('software.index', 'aplicaciones'))
        ->assertInertia(fn ($page) => $page
            ->component('software/Index')
            ->has('opcionesAplicacion.criticidades', 4)
            ->has('opcionesAplicacion.infraestructuras', 6));

    $this->actingAs($this->admin)->get(route('software.index', 'sistemas-operativos'))
        ->assertInertia(fn ($page) => $page->where('opcionesAplicacion', null));
});

test('el antivirus se elige entre las aplicaciones del equipo y se reconoce por su marca', function () {
    $sophos = aplicacion(['nombre' => 'Sophos', 'es_antivirus' => true]);
    $office = aplicacion(['nombre' => 'Office']);
    $equipo = Equipo::create(['etiqueta' => 'OSF-LAP-0200']);
    $equipo->software()->attach([$sophos->id, $office->id]);

    $equipo->load('software');
    expect($equipo->antivirus?->id)->toBe($sophos->id)
        ->and($equipo->aplicaciones->pluck('id')->sort()->values()->all())->toBe([$sophos->id, $office->id]);

    // El formulario ya no tiene un campo aparte: el antivirus sale entre las aplicaciones, marcado
    $formulario = app(EquipoService::class)->getFormData();
    expect($formulario)->not->toHaveKey('antivirus')
        ->and($formulario['aplicaciones']->firstWhere('id', $sophos->id)->es_antivirus)->toBeTrue()
        ->and($formulario['aplicaciones']->pluck('id')->sort()->values()->all())->toBe([$sophos->id, $office->id]);
});

test('la migración pasa los antivirus a aplicaciones y traslada sus permisos', function () {
    $migracion = require database_path('migrations/2026_09_30_160718_unificar_antivirus_en_aplicaciones.php');
    $ejecutar = fn (string $metodo) => (fn () => $this->{$metodo}())->call($migracion);

    // Un antivirus suelto y otro que choca con una aplicación del mismo nombre
    $eset = DB::table('software')->insertGetId(['tipo' => 'antivirus', 'nombre' => 'ESET', 'version' => '', 'estado' => true]);
    $duplicado = DB::table('software')->insertGetId(['tipo' => 'antivirus', 'nombre' => 'Defender', 'version' => '', 'estado' => true]);
    $defender = aplicacion(['nombre' => 'Defender']);
    $equipo = Equipo::create(['etiqueta' => 'OSF-LAP-0201']);
    DB::table('equipo_software')->insert(['equipo_id' => $equipo->id, 'software_id' => $duplicado]);

    $verAntivirus = Permission::create(['name' => 'inventario.antivirus.ver', 'guard_name' => 'web']);
    $rol = Role::create(['name' => 'Soporte', 'guard_name' => 'web']);
    $rol->givePermissionTo($verAntivirus);

    $ejecutar('moverAntivirus');
    $ejecutar('trasladarPermisos');
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    expect(Software::find($eset))->tipo->value->toBe('aplicacion')->es_antivirus->toBeTrue()
        ->and(Software::find($duplicado))->toBeNull()
        ->and($defender->fresh()->es_antivirus)->toBeTrue()
        ->and(DB::table('equipo_software')->where('equipo_id', $equipo->id)->value('software_id'))->toBe($defender->id)
        ->and(Permission::where('name', 'like', 'inventario.antivirus.%')->exists())->toBeFalse()
        ->and($rol->fresh()->hasPermissionTo('inventario.aplicaciones.ver'))->toBeTrue();
});

test('el nombre a mostrar se calcula con nombre y versión, aunque se envíe otro', function () {
    $this->actingAs($this->admin)->post(route('software.store', 'sistemas-operativos'), [
        'nombre' => 'Microsoft Windows',
        'version' => '11 Pro',
        'nombre_mostrar' => 'Otro nombre escrito a mano',
    ])->assertSessionHasNoErrors();

    $windows = Software::sole();
    expect($windows->nombre_mostrar)->toBe('Microsoft Windows 11 Pro');

    $windows->update(['version' => '11 Enterprise']);
    expect($windows->fresh()->nombre_mostrar)->toBe('Microsoft Windows 11 Enterprise')
        ->and(aplicacion(['nombre' => 'SIGA'])->nombre_mostrar)->toBe('SIGA');
});
