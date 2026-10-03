<?php

use App\Models\Asignacion;
use App\Models\Equipo;
use App\Models\Persona;
use App\Models\TipoActivo;
use App\Models\User;
use App\Services\Inventario\Asignacion\AsignacionService;
use Illuminate\Validation\ValidationException;

beforeEach(function () {
    $this->laptop = TipoActivo::create(['nombre' => 'Laptop', 'abreviatura' => 'LAP']);
    $this->celular = TipoActivo::create(['nombre' => 'Smartphone', 'abreviatura' => 'CEL']);
    $this->persona = Persona::create(['numero_documento' => '44556677', 'nombres' => 'Ana', 'apellidos' => 'Paz']);

    // Ana ya tiene una laptop
    $suLaptop = Equipo::create(['etiqueta' => 'OSF-LAP-0001', 'tipo_activo_id' => $this->laptop->id, 'estado' => 'ASIGNADO']);
    Asignacion::create(['equipo_id' => $suLaptop->id, 'persona_id' => $this->persona->id, 'fecha_asignacion' => now()]);

    $this->otraLaptop = Equipo::create(['etiqueta' => 'OSF-LAP-0002', 'tipo_activo_id' => $this->laptop->id]);
    $this->celularNuevo = Equipo::create(['etiqueta' => 'OSF-CEL-0001', 'tipo_activo_id' => $this->celular->id]);
});

test('solo cuenta como doble asignación un equipo del mismo tipo', function () {
    expect(Asignacion::activaDelMismoTipo($this->persona->id, $this->laptop->id)->exists())->toBeTrue()
        ->and(Asignacion::activaDelMismoTipo($this->persona->id, $this->celular->id)->exists())->toBeFalse()
        // Sin tipo conocido no se puede comparar: cualquier asignación vigente cuenta
        ->and(Asignacion::activaDelMismoTipo($this->persona->id, null)->exists())->toBeTrue();
});

test('el aviso al buscar a la persona depende del tipo del equipo que se va a asignar', function () {
    $this->actingAs(User::factory()->create());
    $url = fn (Equipo $equipo) => route('inventario.asignaciones.verificar-activa', $this->persona->id).'?equipo_id='.$equipo->id;

    $this->getJson($url($this->otraLaptop))
        ->assertOk()
        ->assertJsonPath('tiene_asignacion', true)
        ->assertJsonPath('asignacion.tipo_activo', 'Laptop');

    $this->getJson($url($this->celularNuevo))
        ->assertOk()
        ->assertJsonPath('tiene_asignacion', false);
});

test('se puede asignar un equipo disponible o reservado, pero no uno inoperativo', function () {
    $validar = fn (Equipo $equipo) => (fn () => $this->validarEquipo($equipo->id))->call(app(AsignacionService::class));

    $reservado = Equipo::create(['etiqueta' => 'OSF-LAP-0003', 'tipo_activo_id' => $this->laptop->id, 'estado' => 'RESERVADO']);
    $inoperativo = Equipo::create(['etiqueta' => 'OSF-LAP-0004', 'tipo_activo_id' => $this->laptop->id, 'estado' => 'INOPERATIVO']);

    expect($validar($this->celularNuevo)->id)->toBe($this->celularNuevo->id)
        ->and($validar($reservado)->id)->toBe($reservado->id);

    $validar($inoperativo);
})->throws(ValidationException::class, 'Solo se asignan equipos disponibles o reservados');
