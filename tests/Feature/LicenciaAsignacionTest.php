<?php

use App\Models\Equipo;
use App\Models\Equipo_Software;
use App\Models\Licencia;
use App\Models\Software;
use App\Models\User;
use App\Services\Software\AsignacionLicencias;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    foreach (['ver', 'crear', 'editar', 'cambiar-estado'] as $accion) {
        Permission::create(['name' => "inventario.licencias.{$accion}", 'guard_name' => 'web']);
    }

    $this->admin = User::factory()->create();
    $this->admin->givePermissionTo(Permission::pluck('name')->all());
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $this->sophos = Software::create(['tipo' => 'aplicacion', 'nombre' => 'Sophos', 'version' => '', 'es_antivirus' => true, 'estado' => true]);
});

/** Equipos con el software instalado y sin licencia. */
function equiposCon(Software $software, int $cantidad): array
{
    return collect(range(1, $cantidad))->map(function (int $n) use ($software) {
        $equipo = Equipo::create(['etiqueta' => sprintf('OSF-LAP-%04d', Equipo::count() + $n + 500)]);
        $equipo->software()->attach($software->id);

        return $equipo;
    })->all();
}

function licenciaDe(Software $software, array $datos = []): Licencia
{
    return Licencia::create(['software_id' => $software->id, 'tipo_licencia' => 'volumen', 'cantidad_puestos' => 2, 'estado' => true, ...$datos]);
}

test('al registrar una licencia toma los equipos que esperaban y avisa cuántos quedan sin licencia', function () {
    equiposCon($this->sophos, 3);

    $this->actingAs($this->admin)->post(route('licencias.store'), [
        'software_id' => $this->sophos->id, 'tipo_licencia' => 'volumen', 'cantidad_puestos' => 2,
    ])->assertSessionHasNoErrors();

    $this->actingAs($this->admin)->get(route('licencias.index'))
        ->assertInertia(fn ($page) => $page
            ->where('licencias.data.0.instalaciones_count', 2)
            ->where('licencias.data.0.sin_licencia_count', 1));
});

test('reparte primero la licencia que vence antes y no usa las vencidas ni las inactivas', function () {
    $vencida = licenciaDe($this->sophos, ['fecha_vencimiento' => now()->subDay()]);
    $inactiva = licenciaDe($this->sophos, ['estado' => false]);
    $perpetua = licenciaDe($this->sophos, ['cantidad_puestos' => 10]);
    $proxima = licenciaDe($this->sophos, ['fecha_vencimiento' => now()->addMonth()]);
    equiposCon($this->sophos, 3);

    app(AsignacionLicencias::class)->asignarPendientes();

    expect($proxima->instalaciones()->count())->toBe(2)
        ->and($perpetua->instalaciones()->count())->toBe(1)
        ->and($vencida->instalaciones()->count())->toBe(0)
        ->and($inactiva->instalaciones()->count())->toBe(0);
});

test('al guardar un equipo se le asigna licencia a lo que instala', function () {
    $licencia = licenciaDe($this->sophos);
    $equipo = Equipo::create(['etiqueta' => 'OSF-LAP-0900']);
    $equipo->software()->sync([$this->sophos->id]);

    expect(app(AsignacionLicencias::class)->asignarAEquipo($equipo))->toBe(1)
        ->and(Equipo_Software::where('equipo_id', $equipo->id)->value('licencia_id'))->toBe($licencia->id);

    expect(app(AsignacionLicencias::class)->licenciasDelEquipo($equipo->fresh()))
        ->toMatchArray([['software' => 'Sophos', 'licencia' => ['id' => $licencia->id, 'tipo' => $licencia->tipo_licencia->etiqueta(), 'fecha_vencimiento' => null, 'vigencia' => 'sin_vencimiento']]]);
});

test('desde el detalle se asignan equipos a mano sin pasar los puestos y se liberan', function () {
    $licencia = licenciaDe($this->sophos, ['estado' => false]);
    [$uno, $dos, $tres] = equiposCon($this->sophos, 3);
    $licencia->update(['estado' => true]);

    $this->actingAs($this->admin)->getJson(route('licencias.equipos.candidatos', ['licencia' => $licencia, 'q' => '']))
        ->assertOk()->assertJsonCount(3, 'equipos');

    $this->actingAs($this->admin)->post(route('licencias.equipos.asignar', $licencia), ['equipos' => [$uno->id, $dos->id, $tres->id]])
        ->assertSessionHasErrors('equipos');

    $this->actingAs($this->admin)->post(route('licencias.equipos.asignar', $licencia), ['equipos' => [$uno->id, $dos->id]])
        ->assertSessionHasNoErrors();

    $this->actingAs($this->admin)->getJson(route('licencias.equipos', $licencia))
        ->assertJsonCount(2, 'equipos')
        ->assertJsonPath('equipos.0.etiqueta', $uno->etiqueta);

    $this->actingAs($this->admin)->delete(route('licencias.equipos.liberar', ['licencia' => $licencia, 'equipo' => $uno->etiqueta]))
        ->assertSessionHasNoErrors();

    expect($licencia->instalaciones()->pluck('equipo_id')->all())->toBe([$dos->id]);
});

test('solo quien edita licencias puede asignar o liberar equipos', function () {
    $lector = User::factory()->create();
    $lector->givePermissionTo('inventario.licencias.ver');
    app(PermissionRegistrar::class)->forgetCachedPermissions();
    $licencia = licenciaDe($this->sophos);
    [$equipo] = equiposCon($this->sophos, 1);

    $this->actingAs($lector)->getJson(route('licencias.equipos', $licencia))->assertOk();
    $this->actingAs($lector)->post(route('licencias.equipos.asignar', $licencia), ['equipos' => [$equipo->id]])->assertForbidden();
});

test('si la licencia cambia de software libera sus equipos', function () {
    $licencia = licenciaDe($this->sophos);
    equiposCon($this->sophos, 2);
    app(AsignacionLicencias::class)->asignarPendientes();
    $office = Software::create(['tipo' => 'aplicacion', 'nombre' => 'Office', 'version' => '', 'estado' => true]);

    $this->actingAs($this->admin)->put(route('licencias.update', $licencia), [
        'software_id' => $office->id, 'tipo_licencia' => 'volumen', 'cantidad_puestos' => 2,
    ])->assertSessionHasNoErrors();

    expect($licencia->instalaciones()->count())->toBe(0);
});

test('el comando asigna las licencias a los equipos que ya existían', function () {
    equiposCon($this->sophos, 3);
    // Creada directo en el modelo, como las licencias previas a la asignación automática
    licenciaDe($this->sophos);

    $this->artisan('licencias:asignar')->assertSuccessful();

    expect(Equipo_Software::whereNotNull('licencia_id')->count())->toBe(2);
});
