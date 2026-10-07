<?php

use App\Models\Acta;
use App\Models\Asignacion;
use App\Models\Empresa;
use App\Models\Equipo;
use App\Models\Persona;
use App\Models\TipoActivo;
use App\Models\User;
use App\Services\Actas\ActaService;
use App\Services\Actas\MontoEnLetras;
use App\Services\Inventario\Asignacion\AsignacionService;
use App\Services\Inventario\Ventas\VentaService;
use Illuminate\Validation\ValidationException;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    // La migración de ventas crea el permiso
    $this->ti = User::factory()->create();
    $this->ti->givePermissionTo('inventario.equipos.vender');
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $empresa = Empresa::create(['razon_social' => 'OCEANO SEAFOOD S.A.', 'ruc' => '20600581768', 'abreviatura' => 'OSF']);
    $this->comprador = Persona::create(['numero_documento' => '44556677', 'nombres' => 'Ana', 'apellidos' => 'Paz', 'empresa_id' => $empresa->id]);
    $this->usuarioComprador = User::factory()->create(['persona_id' => $this->comprador->id]);
    $laptop = TipoActivo::create(['nombre' => 'Laptop', 'abreviatura' => 'LAP']);
    $this->equipo = Equipo::create(['etiqueta' => 'OSF-LAP-0500', 'tipo_activo_id' => $laptop->id, 'estado' => 'DISPONIBLE']);
});

function vender(array $datos = []): Acta
{
    test()->actingAs(test()->ti)->post(route('inventario.equipos.vender', test()->equipo), [
        'persona_id' => test()->comprador->id,
        'precio' => 1000,
        'cuotas' => 3,
        'mes_inicio' => '2026-11',
        ...$datos,
    ])->assertSessionHasNoErrors();

    return Acta::where('tipo_documento', Acta::TIPO_VENTA)->latest('id')->firstOrFail();
}

test('vender reserva el equipo y crea el acta de venta con su cronograma', function () {
    $acta = vender();

    expect($this->equipo->fresh()->estado)->toBe('RESERVADO')
        ->and($acta->codigo_documento)->toBe('OSFVEN0001')
        ->and($acta->estado_aprobacion)->toBe(Acta::ESTADO_PENDIENTE)
        ->and((float) $acta->precio_venta)->toBe(1000.0)
        ->and($acta->cronograma_venta)->toBe([
            ['item' => 1, 'periodo' => '2026-11', 'monto' => 333.33],
            ['item' => 2, 'periodo' => '2026-12', 'monto' => 333.33],
            ['item' => 3, 'periodo' => '2027-01', 'monto' => 333.34],
        ])
        ->and($acta->asignacion->tipo_asignacion)->toBe('VENTA');
});

test('solo se venden equipos disponibles y no se puede asignar uno reservado por venta', function () {
    vender();

    // Otra venta del mismo equipo
    $this->actingAs($this->ti)->post(route('inventario.equipos.vender', $this->equipo), [
        'persona_id' => $this->comprador->id, 'precio' => 500, 'cuotas' => 1, 'mes_inicio' => '2026-11',
    ])->assertSessionHasErrors('equipo_id');

    // Asignarlo a otra persona
    $validar = fn () => (fn () => $this->validarEquipo(test()->equipo->id))->call(app(AsignacionService::class));
    expect($validar)->toThrow(ValidationException::class, 'reservado por una venta');
});

test('al firmar el comprador el equipo queda vendido e inactivo', function () {
    $acta = vender();

    $this->actingAs($this->usuarioComprador);
    app(ActaService::class)->aprobar($acta, $this->comprador->id, 'firmas/prueba.png');

    expect($this->equipo->fresh()->estado)->toBe('INACTIVO')
        ->and($acta->fresh()->estado_aprobacion)->toBe(Acta::ESTADO_APROBADO)
        ->and($acta->asignacion->fresh()->fecha_devolucion)->not->toBeNull()
        ->and($this->equipo->estadoHistorial()->latest('id')->value('motivo'))->toContain('Vendido');
});

test('si el comprador la rechaza o TI la anula el equipo vuelve a estar disponible', function () {
    $acta = vender();
    $this->actingAs($this->ti)->post(route('inventario.actas.anular-venta', $acta), ['motivo' => 'Ya no lo quiere'])->assertSessionHasNoErrors();

    expect($this->equipo->fresh()->estado)->toBe('DISPONIBLE')
        ->and($acta->fresh()->estado_aprobacion)->toBe(Acta::ESTADO_RECHAZADO)
        ->and(Asignacion::where('equipo_id', $this->equipo->id)->whereNull('fecha_devolucion')->exists())->toBeFalse();

    // Ya disponible, se puede volver a vender
    expect(vender(['precio' => 800])->codigo_documento)->toBe('OSFVEN0002');
});

test('vender requiere el permiso', function () {
    $this->actingAs(User::factory()->create())->post(route('inventario.equipos.vender', $this->equipo), [
        'persona_id' => $this->comprador->id, 'precio' => 1000, 'cuotas' => 3, 'mes_inicio' => '2026-11',
    ])->assertForbidden();
});

test('el PDF de venta usa el formato OSFC-TI-FT-06 con el precio en letras y el cronograma', function () {
    $acta = vender(['precio' => 1250.5, 'cuotas' => 2]);
    $acta->load(['firmas', 'creador', 'asignacion']);

    $html = view('pdf.acta', ['acta' => $acta])->render();

    expect($html)
        ->toContain('FORMATO DE VENTA DE EQUIPO TECNOLÓGICO')
        ->toContain('OSFC-TI-FT-06')
        ->toContain('S/ 1,250.50 (MIL DOSCIENTOS CINCUENTA CON 50/100 SOLES)')
        ->toContain('AUTORIZACIÓN DE DESCUENTO')
        ->toContain('Noviembre 2026')
        ->toContain('Diciembre 2026')
        ->toContain('V°B° TI')
        ->not->toContain('Check list de configuraciones');
});

test('el monto en letras sigue las reglas del castellano', function (float $monto, string $texto) {
    expect(MontoEnLetras::convertir($monto))->toBe($texto);
})->with([
    [200, 'DOSCIENTOS CON 00/100'],
    [100, 'CIEN CON 00/100'],
    [1001, 'MIL UNO CON 00/100'],
    [21000, 'VEINTIÚN MIL CON 00/100'],
    [3599.9, 'TRES MIL QUINIENTOS NOVENTA Y NUEVE CON 90/100'],
    [0.5, 'CERO CON 50/100'],
]);

test('el cronograma reparte el precio en cuotas iguales y ajusta el redondeo en la última', function () {
    $cuotas = VentaService::cronograma(100, 3, '2026-12');

    expect(array_column($cuotas, 'periodo'))->toBe(['2026-12', '2027-01', '2027-02'])
        ->and(array_sum(array_column($cuotas, 'monto')))->toBe(100.0);
});
