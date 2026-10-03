<?php

use App\Http\Requests\Inventario\Asignaciones\DevolverAsignacionRequest;
use App\Models\Acta;
use App\Services\Inventario\Asignacion\AsignacionService;
use Illuminate\Support\Facades\Validator;

/** Acta en memoria con lo mínimo que usa la plantilla del PDF. */
function actaDe(string $tipo, array $datos = []): Acta
{
    $acta = new Acta([
        'tipo_documento' => $tipo,
        'codigo_documento' => $tipo === Acta::TIPO_DEVOLUCION ? 'PLX2DEV0001' : 'PLX2CMP0001',
        'version' => 1,
        'snapshot_datos' => [
            'equipo' => ['tipo' => 'Laptop', 'fabricante' => 'Lenovo', 'modelo' => 'V15 G2', 'numero_serie' => 'PF36NT76'],
            'persona' => ['nombres' => 'Julissa', 'apellidos' => 'Nilupu'],
            'asignacion' => ['fecha_asignacion' => '2026-06-30 08:00:00', 'motivo_asignacion' => 'ASIGNACION_DIRECTA'],
        ],
        ...$datos,
    ]);
    $acta->created_at = now();
    $acta->setRelation('firmas', collect())->setRelation('creador', null)->setRelation('asignacion', null);

    return $acta;
}

test('el acta de devolución usa el mismo formato estándar, con su título, motivo y firmas invertidas', function () {
    $html = view('pdf.acta', ['acta' => actaDe(Acta::TIPO_DEVOLUCION, ['motivo_devolucion' => 'ACTUALIZACION'])])->render();

    expect($html)
        ->toContain('FORMATO DE ESPECIFICACIONES DE DEVOLUCIÓN DE EQUIPO INFORMÁTICO')
        ->toContain('OSFC-TI-FT-04')
        ->toContain('se ha hecho la devolución de un equipo informático')
        ->toContain('Check list de configuraciones iniciales del equipo')
        ->toContain('Actualización / Reemplazo')
        ->not->toContain('CONSTANCIA DE ENTREGA');

    // Entrega el colaborador (izquierda) y recibe TI (derecha)
    expect(strpos($html, 'Entregado por:'))->toBeLessThan(strpos($html, 'Recibido por:'))
        ->and(substr($html, strpos($html, 'Entregado por:'), 120))->toContain('JULISSA NILUPU');
});

test('el acta de entrega no cambia: checklist y constancia', function () {
    $html = view('pdf.acta', ['acta' => actaDe(Acta::TIPO_ENTREGA)])->render();

    expect($html)
        ->toContain('FORMATO DE ESPECIFICACIONES DE ENTREGA DE EQUIPO INFORMÁTICO')
        ->toContain('Check list de configuraciones iniciales del equipo')
        ->toContain('CONSTANCIA DE ENTREGA DE EQUIPO INFORMÁTICO')
        ->not->toContain('FORMATO DE DEVOLUCIÓN');
});

test('en una avería por error del usuario el acta muestra la causa y el precio de reparación', function () {
    $html = view('pdf.acta', ['acta' => actaDe(Acta::TIPO_DEVOLUCION, [
        'motivo_devolucion' => 'AVERIA',
        'causa_averia' => 'ERROR_USUARIO',
        'costo_reparacion' => 350.5,
        'moneda_reparacion' => 'PEN',
    ])])->render();

    expect($html)
        ->toContain('Avería – error del usuario')
        ->toContain('Precio de reparación del equipo:')
        ->toContain('PEN 350.50')
        ->not->toContain('Precio de reposición del equipo:');
});

test('la devolución exige la causa de la avería y el precio si fue error del usuario', function () {
    $reglas = (new DevolverAsignacionRequest)->rules();
    $valida = fn (array $datos) => Validator::make($datos, $reglas);

    expect($valida(['motivo_devolucion' => 'AVERIA'])->errors()->has('causa_averia'))->toBeTrue()
        ->and($valida(['motivo_devolucion' => 'AVERIA', 'causa_averia' => 'ERROR_USUARIO'])->errors()->has('costo_reparacion'))->toBeTrue()
        ->and($valida(['motivo_devolucion' => 'AVERIA', 'causa_averia' => 'FALLA_EQUIPO'])->passes())->toBeTrue()
        ->and($valida(['motivo_devolucion' => 'AVERIA', 'causa_averia' => 'ERROR_USUARIO', 'costo_reparacion' => 120, 'moneda_reparacion' => 'PEN'])->passes())->toBeTrue()
        ->and($valida(['motivo_devolucion' => 'CESE'])->passes())->toBeTrue();

    // Solo se guarda lo que aplica: sin avería no hay causa; con falla del equipo no hay costo
    $guardar = fn (array $datos) => (fn () => $this->datosAveria($datos))->call(app(AsignacionService::class));
    expect($guardar(['motivo_devolucion' => 'CESE', 'causa_averia' => 'ERROR_USUARIO', 'costo_reparacion' => 10])['causa_averia'])->toBeNull()
        ->and($guardar(['motivo_devolucion' => 'AVERIA', 'causa_averia' => 'FALLA_EQUIPO', 'costo_reparacion' => 10])['costo_reparacion'])->toBeNull()
        ->and($guardar(['motivo_devolucion' => 'AVERIA', 'causa_averia' => 'ERROR_USUARIO', 'costo_reparacion' => '99.9']))
        ->toBe(['causa_averia' => 'ERROR_USUARIO', 'costo_reparacion' => 99.9, 'moneda_reparacion' => 'PEN']);
});
