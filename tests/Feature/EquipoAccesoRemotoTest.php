<?php

use App\Http\Requests\Inventario\Equipo\ReglasAccesoRemoto;
use App\Models\Equipo;
use App\Services\Inventario\Equipos\EquipoService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

function validarAccesos(array $accesos): Illuminate\Validation\Validator
{
    $reglas = new class
    {
        use ReglasAccesoRemoto;

        public function reglas(): array
        {
            return $this->reglasAccesoRemoto();
        }

        public function mensajes(): array
        {
            return $this->mensajesAccesoRemoto();
        }
    };

    return Validator::make(['accesos_remotos' => $accesos], $reglas->reglas(), $reglas->mensajes());
}

test('un equipo guarda varias herramientas remotas, cada una con su código', function () {
    $equipo = Equipo::create(['etiqueta' => 'OSF-LAP-0700', 'accesos_remotos' => [
        ['herramienta' => 'Anydesk', 'codigo' => '123 456 789'],
        ['herramienta' => 'Rustdesk', 'codigo' => '987654321'],
    ]]);

    expect($equipo->fresh()->accesos_remotos)->toBe([
        ['herramienta' => 'Anydesk', 'codigo' => '123 456 789'],
        ['herramienta' => 'Rustdesk', 'codigo' => '987654321'],
    ]);
});

test('cada herramienta elegida necesita su código y no se puede repetir', function () {
    expect(validarAccesos([['herramienta' => 'Anydesk', 'codigo' => '1'], ['herramienta' => 'Rustdesk', 'codigo' => '2']])->passes())->toBeTrue()
        ->and(validarAccesos([])->passes())->toBeTrue();

    $sinCodigo = validarAccesos([['herramienta' => 'Anydesk', 'codigo' => '']]);
    expect($sinCodigo->errors()->first('accesos_remotos.0.codigo'))->toBe('Escribe el código de cada herramienta remota que elegiste.');

    expect(validarAccesos([['herramienta' => 'Anydesk', 'codigo' => '1'], ['herramienta' => 'Anydesk', 'codigo' => '2']])->errors()->has('accesos_remotos.1.herramienta'))->toBeTrue()
        ->and(validarAccesos([['herramienta' => 'Chrome Remote', 'codigo' => '1']])->errors()->has('accesos_remotos.0.herramienta'))->toBeTrue();
});

test('al guardar se descartan las filas vacías y sin herramientas queda vacío', function () {
    $normalizar = fn (array $accesos) => (fn () => $this->accesosRemotos(new Request(['accesos_remotos' => $accesos])))->call(app(EquipoService::class));

    expect($normalizar([['herramienta' => 'Anydesk', 'codigo' => ' 123 '], ['herramienta' => 'Rustdesk', 'codigo' => '']]))
        ->toBe([['herramienta' => 'Anydesk', 'codigo' => '123']])
        ->and($normalizar([]))->toBeNull();
});

test('la migración pasa la herramienta y el código que ya tenía cada equipo a la lista', function () {
    $migracion = require database_path('migrations/2026_10_01_152519_accesos_remotos_multiples_en_equipos.php');
    $migracion->down();

    DB::table('equipos')->insert([
        ['etiqueta' => 'OSF-LAP-0801', 'tipo_acceso_remoto' => 'Anydesk', 'codigo_acceso_remoto' => '111 222 333'],
        ['etiqueta' => 'OSF-LAP-0802', 'tipo_acceso_remoto' => null, 'codigo_acceso_remoto' => null],
    ]);

    $migracion->up();

    expect(Equipo::where('etiqueta', 'OSF-LAP-0801')->value('accesos_remotos'))->toBe([['herramienta' => 'Anydesk', 'codigo' => '111 222 333']])
        ->and(Equipo::where('etiqueta', 'OSF-LAP-0802')->value('accesos_remotos'))->toBeNull();
});
