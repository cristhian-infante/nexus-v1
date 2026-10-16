<?php

use App\Models\Acta;
use App\Models\Asignacion;
use App\Models\Empresa;
use App\Models\Equipo;
use App\Models\Licencia;
use App\Models\Persona;
use App\Models\Software;
use App\Models\User;
use App\Services\Inventario\CalidadDatosService;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

function calidad(): CalidadDatosService
{
    return app(CalidadDatosService::class);
}

test('encuentra los números de serie repetidos aunque estén escritos distinto', function () {
    Equipo::create(['etiqueta' => 'OSF-LAP-0002', 'numero_serie' => 'pf-3abc 12']);
    Equipo::create(['etiqueta' => 'OSF-LAP-0001', 'numero_serie' => 'PF3ABC12']);
    Equipo::create(['etiqueta' => 'OSF-LAP-0003', 'numero_serie' => 'OTRA']);

    $series = calidad()->seriesRepetidas();

    expect($series)->toHaveCount(1)
        ->and(array_column($series[0]['equipos'], 'etiqueta'))->toBe(['OSF-LAP-0001', 'OSF-LAP-0002']);
});

test('marca el software instalado en más equipos que los puestos de sus licencias', function () {
    $sophos = Software::create(['tipo' => 'aplicacion', 'nombre' => 'Sophos', 'version' => '', 'estado' => true]);
    $office = Software::create(['tipo' => 'aplicacion', 'nombre' => 'Office', 'version' => '', 'estado' => true]);
    Licencia::create(['software_id' => $sophos->id, 'tipo_licencia' => 'volumen', 'cantidad_puestos' => 2, 'estado' => true]);
    Licencia::create(['software_id' => $office->id, 'tipo_licencia' => 'volumen', 'cantidad_puestos' => 5, 'estado' => true]);

    foreach (range(1, 3) as $n) {
        $equipo = Equipo::create(['etiqueta' => "OSF-LAP-000{$n}"]);
        $equipo->software()->attach([$sophos->id, $office->id]);
    }

    $excedidas = calidad()->licenciasExcedidas();

    expect($excedidas)->toHaveCount(1)
        ->and($excedidas[0])->toMatchArray(['nombre' => 'Sophos', 'instalaciones' => 3, 'puestos' => 2, 'exceso' => 1]);
});

test('lista las asignaciones vigentes sin acta firmada, salvo las recientes y las firmadas', function () {
    $empresa = Empresa::create(['razon_social' => 'OCEANO SEAFOOD S.A.', 'ruc' => '20600581768', 'abreviatura' => 'OSF']);
    $persona = Persona::create(['numero_documento' => '44556677', 'nombres' => 'Ana', 'apellidos' => 'Paz', 'empresa_id' => $empresa->id]);
    $asignar = fn (string $etiqueta, $fecha, array $datos = []) => Asignacion::create([
        'equipo_id' => Equipo::create(['etiqueta' => $etiqueta])->id,
        'persona_id' => $persona->id,
        'fecha_asignacion' => $fecha,
        ...$datos,
    ]);

    $sinActa = $asignar('OSF-LAP-0001', now()->subMonth());
    $pendiente = $asignar('OSF-LAP-0002', now()->subMonths(2));
    Acta::create(['asignacion_id' => $pendiente->id, 'tipo_documento' => 'ENTREGA', 'codigo_documento' => 'OSFENT0001']);
    $firmada = $asignar('OSF-LAP-0003', now()->subMonth());
    Acta::create(['asignacion_id' => $firmada->id, 'tipo_documento' => 'ENTREGA', 'codigo_documento' => 'OSFENT0002', 'estado_aprobacion' => 'APROBADO']);
    $asignar('OSF-LAP-0004', now()->subDays(2));
    $asignar('OSF-LAP-0005', now()->subMonth(), ['fecha_devolucion' => now()]);

    $lista = calidad()->asignacionesSinActaFirmada()->getCollection();

    expect($lista->pluck('equipo')->all())->toBe(['OSF-LAP-0001', 'OSF-LAP-0002'])
        ->and($lista[0]['acta'])->toBeNull()
        ->and($lista[1])->toMatchArray(['acta' => 'PENDIENTE', 'codigo_acta' => 'OSFENT0001']);
});

test('detecta el software registrado dos veces con y sin tildes', function () {
    Software::create(['tipo' => 'aplicacion', 'nombre' => 'Aplicación Contable', 'version' => '2024', 'estado' => true]);
    Software::create(['tipo' => 'aplicacion', 'nombre' => 'aplicacion  contable', 'version' => '2024', 'estado' => true]);
    Software::create(['tipo' => 'aplicacion', 'nombre' => 'Aplicacion Contable', 'version' => '2025', 'estado' => true]);

    $duplicados = calidad()->softwareDuplicado();

    expect($duplicados)->toHaveCount(1)
        ->and($duplicados[0]['registros'])->toHaveCount(2)
        ->and($duplicados[0]['tipo'])->toBe('aplicaciones');
});

test('la página muestra el resumen a quien edita equipos y no a los demás', function () {
    Equipo::create(['etiqueta' => 'OSF-LAP-0001', 'mac_wifi' => 'AABB']);
    $tecnico = User::factory()->create();
    $tecnico->givePermissionTo(Permission::findOrCreate('inventario.equipos.editar'));
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $this->actingAs($tecnico)
        ->get(route('inventario.calidad-datos'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('inventario/calidad-datos/index')
            ->where('macs', 1)
            ->has('series', 0)
            ->where('totalSinActa', 0)
            ->where('sinActa.total', 0));

    $this->actingAs(User::factory()->create())->get(route('inventario.calidad-datos'))->assertForbidden();
});

test('las asignaciones sin acta se paginan y se buscan sin cambiar el total del resumen', function () {
    $empresa = Empresa::create(['razon_social' => 'OCEANO SEAFOOD S.A.', 'ruc' => '20600581768', 'abreviatura' => 'OSF']);
    $ana = Persona::create(['numero_documento' => '44556677', 'nombres' => 'Ana', 'apellidos' => 'Paz', 'empresa_id' => $empresa->id]);
    $luis = Persona::create(['numero_documento' => '11223344', 'nombres' => 'Luis', 'apellidos' => 'Rojas', 'empresa_id' => $empresa->id]);

    foreach (range(1, CalidadDatosService::POR_PAGINA_SIN_ACTA + 5) as $n) {
        Asignacion::create([
            'equipo_id' => Equipo::create(['etiqueta' => sprintf('OSF-LAP-%04d', $n)])->id,
            'persona_id' => $n === 1 ? $luis->id : $ana->id,
            'fecha_asignacion' => now()->subMonths(2)->addDays($n),
        ]);
    }

    $tecnico = User::factory()->create();
    $tecnico->givePermissionTo(Permission::findOrCreate('inventario.equipos.editar'));
    app(PermissionRegistrar::class)->forgetCachedPermissions();
    $total = CalidadDatosService::POR_PAGINA_SIN_ACTA + 5;

    $this->actingAs($tecnico)
        ->get(route('inventario.calidad-datos', ['page' => 2]))
        ->assertInertia(fn (Assert $page) => $page
            ->where('totalSinActa', $total)
            ->where('sinActa.total', $total)
            ->where('sinActa.current_page', 2)
            ->has('sinActa.data', 5));

    $this->actingAs($tecnico)
        ->get(route('inventario.calidad-datos', ['search' => 'rojas']))
        ->assertInertia(fn (Assert $page) => $page
            ->where('totalSinActa', $total)
            ->where('sinActa.total', 1)
            ->where('sinActa.data.0.equipo', 'OSF-LAP-0001')
            ->where('search', 'rojas'));
});
