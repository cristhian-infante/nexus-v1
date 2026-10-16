<?php

use App\Models\Equipo;
use App\Models\User;
use Illuminate\Testing\TestResponse;
use PhpOffice\PhpSpreadsheet\IOFactory;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    $this->usuario = User::factory()->create();
    $this->usuario->givePermissionTo(Permission::findOrCreate('inventario.equipos.ver'));
    app(PermissionRegistrar::class)->forgetCachedPermissions();
});

/** @return list<list<mixed>> filas de la hoja Equipos del Excel descargado */
function leerExcel(TestResponse $respuesta): array
{
    $archivo = tempnam(sys_get_temp_dir(), 'equipos').'.xlsx';
    file_put_contents($archivo, $respuesta->streamedContent());
    $filas = IOFactory::load($archivo)->getSheetByName('Equipos')->toArray();
    unlink($archivo);

    return $filas;
}

test('exporta a Excel todos los equipos del listado con sus datos', function () {
    Equipo::create(['etiqueta' => 'OSF-LAP-0002', 'estado' => 'DISPONIBLE', 'mac_wifi' => 'AA:BB:CC:DD:EE:FF']);
    Equipo::create(['etiqueta' => 'OSF-LAP-0001', 'estado' => 'ASIGNADO']);

    $respuesta = $this->actingAs($this->usuario)->get(route('inventario.equipos.exportar'))->assertOk();

    expect($respuesta->headers->get('Content-Disposition'))->toContain('equipos_');

    $filas = leerExcel($respuesta);
    expect($filas[0][0])->toBe('Etiqueta')
        ->and(array_column(array_slice($filas, 1), 0))->toBe(['OSF-LAP-0001', 'OSF-LAP-0002'])
        ->and($filas[2][13])->toBe('AA:BB:CC:DD:EE:FF');
});

test('la exportación respeta los filtros del listado', function () {
    Equipo::create(['etiqueta' => 'OSF-LAP-0001', 'estado' => 'DISPONIBLE']);
    Equipo::create(['etiqueta' => 'OSF-LAP-0002', 'estado' => 'ASIGNADO']);

    $respuesta = $this->actingAs($this->usuario)->get(route('inventario.equipos.exportar', ['estado' => 'ASIGNADO']))->assertOk();

    expect(array_column(array_slice(leerExcel($respuesta), 1), 0))->toBe(['OSF-LAP-0002']);
});

test('sin permiso para ver equipos no se exporta', function () {
    $this->actingAs(User::factory()->create())->get(route('inventario.equipos.exportar'))->assertForbidden();
});
