<?php

use App\Enums\GrupoTicket;
use App\Models\AplicacionInterna;
use App\Models\ModuloSiga;
use App\Models\Sede;
use App\Models\Ticket;
use App\Models\TicketCategoria;
use App\Models\TicketSla;
use App\Models\User;
use App\Models\Zona;
use Database\Seeders\TicketsSeeder;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    $this->seed(TicketsSeeder::class);

    $this->admin = User::factory()->create();
    $this->admin->givePermissionTo('soporte.catalogos.gestionar');

    $this->tecnico = User::factory()->create(['name' => 'Andy Desarrollador']);
    $this->tecnico->givePermissionTo('soporte.tickets.atender');

    app(PermissionRegistrar::class)->forgetCachedPermissions();
});

function datosCategoria(array $datos = []): array
{
    return array_merge([
        'nombre' => 'Impresoras',
        'descripcion' => 'Atascos, tóner y conexión.',
        'grupo' => 'soporte',
        'pregunta' => null,
        'prioridad_defecto' => 'alta',
        'icono' => 'printer',
        'orden' => 5,
        'estado' => true,
    ], $datos);
}

test('solo quien tiene el permiso entra a los catálogos', function () {
    $this->actingAs(User::factory()->create())->get(route('soporte.catalogos.index'))->assertForbidden();

    $this->actingAs($this->admin)->get(route('soporte.catalogos.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('soporte/catalogos/Index')
            ->has('categorias', 6)
            ->has('modulos', 11)
            ->has('opciones.responsables', 1)
            ->where('opciones.responsables.0.label', 'Andy Desarrollador'));
});

test('crea y edita una categoría', function () {
    $this->actingAs($this->admin)->post(route('soporte.catalogos.categorias.store'), datosCategoria())->assertSessionHasNoErrors();

    $categoria = TicketCategoria::where('nombre', 'Impresoras')->sole();
    expect($categoria->icono)->toBe('printer')
        ->and($categoria->prioridad_defecto->value)->toBe('alta');

    $this->actingAs($this->admin)
        ->put(route('soporte.catalogos.categorias.update', $categoria), datosCategoria(['nombre' => 'Impresoras y escáneres', 'grupo' => 'apps']))
        ->assertSessionHasNoErrors();

    expect($categoria->fresh()->nombre)->toBe('Impresoras y escáneres')
        ->and($categoria->fresh()->grupo)->toBe(GrupoTicket::Apps);
});

test('valida nombre único e ícono permitido', function () {
    $this->actingAs($this->admin)
        ->post(route('soporte.catalogos.categorias.store'), datosCategoria(['nombre' => 'Hardware', 'icono' => 'bomba']))
        ->assertSessionHasErrors(['nombre', 'icono']);

    // Al editar, conservar el propio nombre no choca consigo misma
    $hardware = TicketCategoria::where('nombre', 'Hardware')->sole();
    $this->actingAs($this->admin)
        ->put(route('soporte.catalogos.categorias.update', $hardware), datosCategoria(['nombre' => 'Hardware']))
        ->assertSessionHasNoErrors();
});

test('activa y desactiva; lo inactivo deja de ofrecerse al crear tickets', function () {
    $hardware = TicketCategoria::where('nombre', 'Hardware')->sole();

    $this->actingAs($this->admin)->patch(route('soporte.catalogos.categorias.cambiar-estado', $hardware));
    expect($hardware->fresh()->estado)->toBeFalse();

    $empleado = tap(User::factory()->create())->givePermissionTo('soporte.tickets.crear');
    app(PermissionRegistrar::class)->forgetCachedPermissions();
    $this->actingAs($empleado)->get(route('soporte.tickets.create'))
        ->assertInertia(fn ($page) => $page->has('categorias', 5));
});

test('no elimina lo que ya tiene tickets; lo que no se usa, sí', function () {
    $hardware = TicketCategoria::where('nombre', 'Hardware')->sole();
    Ticket::factory()->create(['categoria_id' => $hardware->id]);

    $this->actingAs($this->admin)
        ->delete(route('soporte.catalogos.categorias.destroy', $hardware))
        ->assertSessionHasErrors(['eliminar' => 'No se puede eliminar: tiene 1 ticket. Desactívalo para que deje de ofrecerse.']);
    expect(TicketCategoria::whereKey($hardware->id)->exists())->toBeTrue();

    $modulo = ModuloSiga::first();
    $this->actingAs($this->admin)->delete(route('soporte.catalogos.modulos.destroy', $modulo))->assertSessionHasNoErrors();
    expect(ModuloSiga::whereKey($modulo->id)->exists())->toBeFalse();
});

test('crea y renombra un módulo de SIGA', function () {
    $this->actingAs($this->admin)->post(route('soporte.catalogos.modulos.store'), ['nombre' => 'Flota', 'estado' => true])->assertSessionHasNoErrors();
    $modulo = ModuloSiga::where('nombre', 'Flota')->sole();

    $this->actingAs($this->admin)->put(route('soporte.catalogos.modulos.update', $modulo), ['nombre' => 'Flota & Transporte', 'estado' => true]);
    expect($modulo->fresh()->nombre)->toBe('Flota & Transporte');
});

test('una aplicación solo puede tener como responsable a un técnico', function () {
    $datos = ['nombre' => 'App de Inventario', 'plataforma' => 'movil', 'orden' => 0, 'estado' => true];

    $this->actingAs($this->admin)
        ->post(route('soporte.catalogos.aplicaciones.store'), [...$datos, 'responsable_id' => $this->admin->id])
        ->assertSessionHasErrors('responsable_id');

    $this->actingAs($this->admin)
        ->post(route('soporte.catalogos.aplicaciones.store'), [...$datos, 'responsable_id' => $this->tecnico->id])
        ->assertSessionHasNoErrors();

    $app = AplicacionInterna::sole();
    expect($app->responsable_id)->toBe($this->tecnico->id);

    // Sin responsable: sus tickets se reparten como los demás
    $this->actingAs($this->admin)->put(route('soporte.catalogos.aplicaciones.update', $app), [...$datos, 'responsable_id' => null]);
    expect($app->fresh()->responsable_id)->toBeNull();
});

// =========================================================
//  ZONAS, COBERTURA Y TIEMPOS (fase 3)
// =========================================================

test('los catálogos incluyen zonas, sedes, técnicos y tiempos', function () {
    $this->actingAs($this->admin)->get(route('soporte.catalogos.index'))
        ->assertInertia(fn ($page) => $page
            ->has('zonas', 3)
            ->has('slas', 4)
            ->where('slas.0.prioridad', 'baja')
            ->has('tecnicos', 1)
            ->where('tecnicos.0.configurado', false));
});

test('crea zonas y asigna la zona de una sede', function () {
    $this->actingAs($this->admin)->post(route('soporte.catalogos.zonas.store'), ['nombre' => 'Oriente'])->assertSessionHasNoErrors();
    $oriente = Zona::where('nombre', 'Oriente')->sole();
    $sede = Sede::create(['nombre' => 'Planta Tarapoto']);

    $this->actingAs($this->admin)->patch(route('soporte.catalogos.sedes.zona', $sede), ['zona_id' => $oriente->id]);
    expect($sede->fresh()->zona_id)->toBe($oriente->id);

    $this->actingAs($this->admin)->post(route('soporte.catalogos.zonas.store'), ['nombre' => 'Norte'])->assertSessionHasErrors('nombre');
});

test('guarda la cobertura de un técnico; vacío de zonas significa todas', function () {
    $norte = Zona::where('nombre', 'Norte')->sole();
    $hardware = TicketCategoria::where('nombre', 'Hardware')->sole();

    $this->actingAs($this->admin)->put(route('soporte.catalogos.tecnicos.cobertura', $this->tecnico), [
        'disponible' => true,
        'zonas' => [$norte->id],
        'categorias' => [$hardware->id],
    ])->assertSessionHasNoErrors();

    $perfil = $this->tecnico->fresh()->perfilTecnico;
    expect($perfil->zonas->pluck('id')->all())->toBe([$norte->id])
        ->and($perfil->categorias->pluck('id')->all())->toBe([$hardware->id]);

    $this->actingAs($this->admin)->put(route('soporte.catalogos.tecnicos.cobertura', $this->tecnico), ['disponible' => false, 'zonas' => [], 'categorias' => [$hardware->id]]);
    expect($perfil->fresh()->disponible)->toBeFalse()->and($perfil->fresh()->zonas)->toHaveCount(0);

    // Solo técnicos: un usuario que no atiende tickets no tiene cobertura
    $this->actingAs($this->admin)
        ->put(route('soporte.catalogos.tecnicos.cobertura', $this->admin), ['disponible' => true, 'zonas' => [], 'categorias' => []])
        ->assertSessionHasErrors('tecnico');
});

test('edita los tiempos por prioridad y valida que la resolución no sea menor que la respuesta', function () {
    $slas = fn (int $critica) => ['slas' => [
        ['prioridad' => 'critica', 'horas_respuesta' => 2, 'horas_resolucion' => $critica],
        ['prioridad' => 'alta', 'horas_respuesta' => 4, 'horas_resolucion' => 8],
    ]];

    $this->actingAs($this->admin)->put(route('soporte.catalogos.slas.update'), $slas(1))->assertSessionHasErrors('slas.0.horas_resolucion');

    $this->actingAs($this->admin)->put(route('soporte.catalogos.slas.update'), $slas(6))->assertSessionHasNoErrors();
    expect(TicketSla::where('prioridad', 'critica')->sole()->horas_resolucion)->toBe(6);
});
