<?php

use App\Enums\EstadoSolicitud;
use App\Models\Area;
use App\Models\Asignacion;
use App\Models\Cargo;
use App\Models\Empresa;
use App\Models\Equipo;
use App\Models\ModuloSiga;
use App\Models\Persona;
use App\Models\Sede;
use App\Models\Solicitud;
use App\Models\SolicitudEquipo;
use App\Models\User;
use App\Notifications\SolicitudNotificacion;
use App\Services\Inventario\Asignacion\AsignacionService;
use Database\Seeders\TicketsSeeder;
use Illuminate\Support\Facades\Notification;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    $this->seed(TicketsSeeder::class);

    $this->empleado = User::factory()->create(['name' => 'Ana Empleada']);
    $this->empleado->givePermissionTo('soporte.solicitudes.crear');

    // Jefe y gerente no necesitan permisos en Nexus: aprueban porque la solicitud se lo pide
    $this->jefe = User::factory()->create(['name' => 'Jorge Jefe']);
    $this->gerente = User::factory()->create(['name' => 'Gina Gerente']);

    $this->tecnico = User::factory()->create(['name' => 'Tomás Técnico']);
    $this->tecnico->givePermissionTo(['soporte.solicitudes.crear', 'soporte.solicitudes.ver-todas', 'soporte.solicitudes.atender']);
    $this->otroTecnico = User::factory()->create(['name' => 'Otto Técnico']);
    $this->otroTecnico->givePermissionTo(['soporte.solicitudes.ver-todas', 'soporte.solicitudes.atender']);

    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $this->area = Area::create(['nombre' => 'Contabilidad', 'jefe_id' => $this->jefe->id, 'gerente_id' => $this->gerente->id]);
    $this->empresa = Empresa::create(['ruc' => '20100000001', 'razon_social' => 'OCEANO SEAFOOD S.A.', 'abreviatura' => 'OSF', 'aplica_siga' => true, 'aplica_sap' => true]);
});

function pedir(User $user, array $datos = []): Solicitud
{
    test()->actingAs($user)->post(route('soporte.solicitudes.store'), array_merge([
        'para_quien' => 'para_mi',
        'area_id' => Area::where('nombre', 'Contabilidad')->value('id'),
        'canal_notificacion' => 'teams',
        'correo' => ['tipo' => 'personal', 'licencias' => ['power_bi']],
    ], $datos))->assertSessionHasNoErrors();

    return Solicitud::latest('id')->first();
}

function avisada(User $user, string $tipo): bool
{
    return Notification::sent($user, SolicitudNotificacion::class)->contains(fn (SolicitudNotificacion $n) => $n->tipo === $tipo);
}

// =========================================================
//  CREACIÓN Y RECORRIDO
// =========================================================

test('una solicitud nace pendiente del jefe del área, con sus bloques y numerada', function () {
    Notification::fake();
    $modulo = ModuloSiga::where('nombre', 'Tesorería & Pagos')->sole();

    $solicitud = pedir($this->empleado, [
        'siga' => ['empresas' => [$this->empresa->id], 'accesos' => [['modulo_siga_id' => $modulo->id, 'permiso' => 'lectura']]],
        'ia' => ['copilot' => true],
        'equipo' => ['laptop' => true, 'telefonia' => 'solo_linea'],
    ]);

    expect($solicitud->codigo)->toBe('RQ-00001')
        ->and($solicitud->estado)->toBe(EstadoSolicitud::PendJefe)
        ->and($solicitud->jefe_id)->toBe($this->jefe->id)
        ->and($solicitud->gerente_id)->toBe($this->gerente->id)
        ->and($solicitud->persona_nombre)->toBe('Ana Empleada')
        ->and($solicitud->correo->licencias)->toBe(['power_bi'])
        ->and($solicitud->siga->accesos->sole()->permiso)->toBe('lectura')
        ->and($solicitud->resumen())->toBe('Correo; SIGA (1 módulo); IA (Copilot); Equipos (Laptop, Solo línea móvil)');

    expect(avisada($this->empleado, 'enviada'))->toBeTrue()
        ->and(avisada($this->jefe, 'por_aprobar'))->toBeTrue()
        ->and(avisada($this->gerente, 'por_aprobar'))->toBeFalse();
});

test('sin jefe, con jefe igual al gerente o si quien pide es el jefe, va directo al gerente', function () {
    $this->area->update(['jefe_id' => null]);
    expect(pedir($this->empleado)->estado)->toBe(EstadoSolicitud::PendGerencia);

    $this->area->update(['jefe_id' => $this->gerente->id]);
    expect(pedir($this->empleado)->estado)->toBe(EstadoSolicitud::PendGerencia);

    $this->area->update(['jefe_id' => $this->jefe->id]);
    $this->jefe->givePermissionTo('soporte.solicitudes.crear');
    app(PermissionRegistrar::class)->forgetCachedPermissions();
    expect(pedir($this->jefe)->estado)->toBe(EstadoSolicitud::PendGerencia);
});

test('si la pide el gerente del área nace aprobada y va a TI', function () {
    Notification::fake();
    $this->gerente->givePermissionTo('soporte.solicitudes.crear');
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $solicitud = pedir($this->gerente);

    expect($solicitud->estado)->toBe(EstadoSolicitud::Aprobada)
        ->and($solicitud->autoaprobada)->toBeTrue()
        ->and($solicitud->jefe_id)->toBeNull()
        ->and(avisada($this->tecnico, 'para_ti'))->toBeTrue();
});

test('un área sin gerente no recibe solicitudes', function () {
    $this->area->update(['gerente_id' => null]);

    $this->actingAs($this->empleado)->post(route('soporte.solicitudes.store'), [
        'para_quien' => 'para_mi', 'area_id' => $this->area->id, 'canal_notificacion' => 'teams', 'correo' => ['tipo' => 'personal'],
    ])->assertSessionHasErrors('area_id');
});

test('valida que se pida algo y que cada bloque esté completo', function () {
    $base = ['para_quien' => 'ingreso_nuevo', 'area_id' => $this->area->id, 'canal_notificacion' => 'correo'];

    $this->actingAs($this->empleado)->post(route('soporte.solicitudes.store'), $base)
        ->assertSessionHasErrors(['bloques', 'persona_nombre']);

    $this->actingAs($this->empleado)->post(route('soporte.solicitudes.store'), [
        ...$base,
        'persona_nombre' => 'Luis Nuevo',
        'siga' => ['detalle' => 'algo'],
        'ia' => ['detalle' => 'sin herramienta'],
        'equipo' => ['telefonia' => 'ninguna'],
    ])->assertSessionHasErrors(['siga.empresas', 'siga.accesos', 'ia', 'equipo']);
});

// =========================================================
//  APROBACIÓN
// =========================================================

test('aprueba el jefe, luego el gerente, y queda para TI', function () {
    $solicitud = pedir($this->empleado);
    Notification::fake();

    // El gerente no puede adelantarse al jefe
    $this->actingAs($this->gerente)->post(route('soporte.solicitudes.aprobar', $solicitud))->assertForbidden();

    $this->actingAs($this->jefe)->post(route('soporte.solicitudes.aprobar', $solicitud))->assertRedirect();
    expect($solicitud->fresh()->estado)->toBe(EstadoSolicitud::PendGerencia)
        ->and(avisada($this->gerente, 'por_aprobar'))->toBeTrue()
        ->and(avisada($this->empleado, 'avance'))->toBeTrue();

    $this->actingAs($this->jefe)->post(route('soporte.solicitudes.aprobar', $solicitud))->assertForbidden();

    $this->actingAs($this->gerente)->post(route('soporte.solicitudes.aprobar', $solicitud));
    $solicitud->refresh();
    expect($solicitud->estado)->toBe(EstadoSolicitud::Aprobada)
        ->and($solicitud->aprobada_jefe_at)->not->toBeNull()
        ->and($solicitud->aprobada_gerente_at)->not->toBeNull()
        ->and(avisada($this->empleado, 'aprobada'))->toBeTrue()
        ->and(avisada($this->tecnico, 'para_ti'))->toBeTrue()
        ->and($solicitud->historial()->pluck('accion')->all())->toBe(['creada', 'aprobada_jefe', 'aprobada_gerente']);
});

test('rechazar exige motivo y avisa a quien la pidió', function () {
    $solicitud = pedir($this->empleado);
    Notification::fake();

    $this->actingAs($this->jefe)->post(route('soporte.solicitudes.rechazar', $solicitud), ['motivo' => ''])->assertSessionHasErrors('motivo');

    $this->actingAs($this->jefe)->post(route('soporte.solicitudes.rechazar', $solicitud), ['motivo' => 'No corresponde a su puesto.']);

    $solicitud->refresh();
    expect($solicitud->estado)->toBe(EstadoSolicitud::Rechazada)
        ->and($solicitud->rechazada_por)->toBe($this->jefe->id)
        ->and(avisada($this->empleado, 'rechazada'))->toBeTrue();
});

test('quien la pidió puede cancelarla mientras espera aprobación, no después', function () {
    $solicitud = pedir($this->empleado);
    $this->actingAs($this->empleado)->post(route('soporte.solicitudes.cancelar', $solicitud))->assertRedirect();
    expect($solicitud->fresh()->estado)->toBe(EstadoSolicitud::Cancelada);

    $aprobada = Solicitud::factory()->aprobada()->create(['solicitante_id' => $this->empleado->id]);
    $this->actingAs($this->empleado)->post(route('soporte.solicitudes.cancelar', $aprobada))->assertForbidden();
});

// =========================================================
//  ATENCIÓN DE TI
// =========================================================

test('TI toma, reasigna y completa una solicitud aprobada', function () {
    $solicitud = Solicitud::factory()->aprobada()->create(['solicitante_id' => $this->empleado->id]);
    Notification::fake();

    // Solo TI; y no antes de aprobarse
    $this->actingAs($this->empleado)->post(route('soporte.solicitudes.tomar', $solicitud))->assertForbidden();
    $pendiente = Solicitud::factory()->create();
    $this->actingAs($this->tecnico)->post(route('soporte.solicitudes.tomar', $pendiente))->assertForbidden();

    $this->actingAs($this->tecnico)->post(route('soporte.solicitudes.tomar', $solicitud), ['tecnico_id' => $this->otroTecnico->id]);
    expect($solicitud->fresh()->estado)->toBe(EstadoSolicitud::EnAtencion)
        ->and($solicitud->fresh()->atendido_por)->toBe($this->otroTecnico->id)
        ->and(avisada($this->otroTecnico, 'asignada'))->toBeTrue()
        ->and(avisada($this->empleado, 'en_atencion'))->toBeTrue();

    // Completa quien la tiene
    $this->actingAs($this->tecnico)->post(route('soporte.solicitudes.completar', $solicitud))->assertForbidden();
    $this->actingAs($this->otroTecnico)->post(route('soporte.solicitudes.completar', $solicitud), ['notas' => 'Cuenta creada y laptop entregada.']);

    $solicitud->refresh();
    expect($solicitud->estado)->toBe(EstadoSolicitud::Completada)
        ->and($solicitud->notas_atencion)->toBe('Cuenta creada y laptop entregada.')
        ->and(avisada($this->empleado, 'completada'))->toBeTrue();
});

test('TI vincula al atender la asignación de equipo de la persona', function () {
    $persona = Persona::create(['numero_documento' => '44556677', 'nombres' => 'Ana', 'apellidos' => 'Empleada']);
    $this->empleado->update(['persona_id' => $persona->id]);
    $equipo = Equipo::create(['etiqueta' => 'OSF-LAP-0100']);
    $asignacion = Asignacion::create(['equipo_id' => $equipo->id, 'persona_id' => $persona->id, 'fecha_asignacion' => now()]);
    $solicitud = Solicitud::factory()->aprobada()->create(['solicitante_id' => $this->empleado->id]);

    $this->actingAs($this->tecnico)->get(route('soporte.solicitudes.show', $solicitud))
        ->assertInertia(fn ($page) => $page
            ->component('soporte/solicitudes/Show')
            ->has('asignacionesDisponibles', 1)
            ->where('asignacionesDisponibles.0.equipo', 'OSF-LAP-0100'));

    $this->actingAs($this->tecnico)->post(route('soporte.solicitudes.asignaciones.vincular', [$solicitud, $asignacion]));
    expect($asignacion->fresh()->solicitud_id)->toBe($solicitud->id);

    $this->actingAs($this->tecnico)->delete(route('soporte.solicitudes.asignaciones.desvincular', [$solicitud, $asignacion]));
    expect($asignacion->fresh()->solicitud_id)->toBeNull();
});

test('una solicitud de equipos no se completa sin registrar con qué equipos se atendió', function () {
    $persona = Persona::create(['numero_documento' => '44556677', 'nombres' => 'Ana', 'apellidos' => 'Empleada']);
    $this->empleado->update(['persona_id' => $persona->id]);
    $solicitud = Solicitud::factory()->aprobada()->create(['solicitante_id' => $this->empleado->id, 'atendido_por' => $this->tecnico->id]);
    SolicitudEquipo::create(['solicitud_id' => $solicitud->id, 'laptop' => true, 'telefonia' => 'ninguna']);

    $this->actingAs($this->tecnico)->get(route('soporte.solicitudes.show', $solicitud))
        ->assertInertia(fn ($page) => $page->where('solicitud.pide_equipos', true));

    $this->actingAs($this->tecnico)->post(route('soporte.solicitudes.completar', $solicitud))->assertSessionHasErrors('equipos');
    expect($solicitud->fresh()->estado)->toBe(EstadoSolicitud::Aprobada);

    $asignacion = Asignacion::create(['equipo_id' => Equipo::create(['etiqueta' => 'OSF-LAP-0300'])->id, 'persona_id' => $persona->id, 'fecha_asignacion' => now()]);
    $this->actingAs($this->tecnico)->post(route('soporte.solicitudes.asignaciones.vincular', [$solicitud, $asignacion]));

    $this->actingAs($this->tecnico)->post(route('soporte.solicitudes.completar', $solicitud))->assertSessionHasNoErrors();
    expect($solicitud->fresh()->estado)->toBe(EstadoSolicitud::Completada);
});

test('al asignar un equipo a la persona queda vinculado solo a su solicitud de equipos pendiente', function () {
    $persona = Persona::create(['numero_documento' => '44556677', 'nombres' => 'Ana', 'apellidos' => 'Empleada']);
    $this->empleado->update(['persona_id' => $persona->id]);
    $suya = Solicitud::factory()->aprobada()->create(['solicitante_id' => $this->empleado->id]);
    SolicitudEquipo::create(['solicitud_id' => $suya->id, 'laptop' => true, 'telefonia' => 'ninguna']);
    // Una de otra persona y una sin equipos no cuentan
    SolicitudEquipo::create(['solicitud_id' => Solicitud::factory()->aprobada()->create()->id, 'pc' => true, 'telefonia' => 'ninguna']);
    Solicitud::factory()->aprobada()->create(['solicitante_id' => $this->empleado->id]);

    $asignacion = Asignacion::create(['equipo_id' => Equipo::create(['etiqueta' => 'OSF-LAP-0301'])->id, 'persona_id' => $persona->id, 'fecha_asignacion' => now()]);
    $this->actingAs($this->tecnico);
    (fn () => $this->vincularASolicitudPendiente($asignacion, $persona))->call(app(AsignacionService::class));

    expect($asignacion->fresh()->solicitud_id)->toBe($suya->id)
        ->and($suya->historial()->where('accion', 'asignacion_vinculada')->exists())->toBeTrue();
});

test('si la persona tiene dos solicitudes de equipos pendientes no se adivina a cuál vincular', function () {
    $persona = Persona::create(['numero_documento' => '44556677', 'nombres' => 'Ana', 'apellidos' => 'Empleada']);
    $this->empleado->update(['persona_id' => $persona->id]);
    foreach ([1, 2] as $_) {
        SolicitudEquipo::create(['solicitud_id' => Solicitud::factory()->aprobada()->create(['solicitante_id' => $this->empleado->id])->id, 'laptop' => true, 'telefonia' => 'ninguna']);
    }

    $asignacion = Asignacion::create(['equipo_id' => Equipo::create(['etiqueta' => 'OSF-LAP-0302'])->id, 'persona_id' => $persona->id, 'fecha_asignacion' => now()]);
    $this->actingAs($this->tecnico);
    (fn () => $this->vincularASolicitudPendiente($asignacion, $persona))->call(app(AsignacionService::class));

    expect($asignacion->fresh()->solicitud_id)->toBeNull();
});

// =========================================================
//  VISIBILIDAD Y BANDEJAS
// =========================================================

test('la ven quien la pidió, sus aprobadores y TI; nadie más', function () {
    $solicitud = pedir($this->empleado);
    $extrano = User::factory()->create();

    foreach ([$this->empleado, $this->jefe, $this->gerente, $this->tecnico] as $user) {
        $this->actingAs($user)->get(route('soporte.solicitudes.show', $solicitud))->assertOk();
    }
    $this->actingAs($extrano)->get(route('soporte.solicitudes.show', $solicitud))->assertForbidden();
});

test('el jefe entra directo a su bandeja de aprobaciones', function () {
    pedir($this->empleado);

    $this->actingAs($this->jefe)->get(route('soporte.solicitudes.index'))
        ->assertInertia(fn ($page) => $page
            ->component('soporte/solicitudes/Index')
            ->where('vista', 'por_aprobar')
            ->where('resumen.por_aprobar', 1)
            ->has('solicitudes.data', 1)
            ->where('solicitudes.data.0.aprobador_actual', 'Jorge Jefe'));

    $this->actingAs($this->tecnico)->get(route('soporte.solicitudes.index', ['vista' => 'todas']))
        ->assertInertia(fn ($page) => $page->where('vista', 'todas')->has('solicitudes.data', 1));
});

test('el formulario sugiere el área según el departamento del AD', function () {
    $this->empleado->update(['area_ad' => 'CONTABILIDAD']);

    $this->actingAs($this->empleado)->get(route('soporte.solicitudes.create'))
        ->assertInertia(fn ($page) => $page
            ->component('soporte/solicitudes/Create')
            ->where('areaSugerida', $this->area->id)
            ->where('areas.0.gerente', 'Gina Gerente'));
});

// =========================================================
//  ÁREAS
// =========================================================

test('solo quien configura administra las áreas y sus aprobadores', function () {
    $this->actingAs($this->empleado)->get(route('soporte.solicitudes.areas.index'))->assertForbidden();

    $admin = User::factory()->create();
    $admin->givePermissionTo('soporte.solicitudes.configurar');
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $this->actingAs($admin)->post(route('soporte.solicitudes.areas.store'), [
        'nombre' => 'Logística', 'jefe_id' => $this->jefe->id, 'gerente_id' => $this->gerente->id, 'estado' => true,
    ])->assertSessionHasNoErrors();

    $logistica = Area::where('nombre', 'Logística')->sole();
    $this->actingAs($admin)->put(route('soporte.solicitudes.areas.update', $logistica), ['nombre' => 'Logística', 'padre_id' => $logistica->id])
        ->assertSessionHasErrors('padre_id');

    pedir($this->empleado);
    $this->actingAs($admin)->delete(route('soporte.solicitudes.areas.destroy', $this->area))->assertSessionHasErrors('eliminar');
});

test('trae del AD las áreas que faltan, sin duplicar las que ya existen aunque estén desactivadas', function () {
    $admin = User::factory()->create();
    $admin->givePermissionTo('soporte.solicitudes.configurar');
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    Area::create(['nombre' => 'Logística', 'estado' => false]);
    User::factory()->create(['area_ad' => 'CONTABILIDAD']);
    User::factory()->create(['area_ad' => 'Logistica']);
    User::factory()->count(2)->create(['area_ad' => 'Tecnologías de la Información']);

    $this->actingAs($this->empleado)->post(route('soporte.solicitudes.areas.sincronizar-ad'))->assertForbidden();

    $this->actingAs($admin)->post(route('soporte.solicitudes.areas.sincronizar-ad'))->assertRedirect();

    expect(Area::pluck('nombre')->sort()->values()->all())
        ->toBe(['Contabilidad', 'Logística', 'Tecnologías de la Información']);
});

test('para uno mismo, DNI, cargo, empresa y sede salen de la ficha aunque se envíen otros', function () {
    $cargo = Cargo::create(['nombre' => 'Analista contable']);
    $sede = Sede::create(['nombre' => 'Oficina Surco 3']);
    $persona = Persona::create([
        'numero_documento' => '44556677', 'nombres' => 'Ana', 'apellidos' => 'Empleada',
        'cargo_id' => $cargo->id, 'empresa_id' => $this->empresa->id, 'sede_id' => $sede->id,
    ]);
    $this->empleado->update(['persona_id' => $persona->id]);
    $otraEmpresa = Empresa::create(['ruc' => '20100000002', 'razon_social' => 'OTRA S.A.C.', 'abreviatura' => 'OTR']);

    $solicitud = pedir($this->empleado, [
        'documento' => '99999999',
        'cargo' => 'Gerente general',
        'empresa_id' => $otraEmpresa->id,
        'sede_id' => null,
    ]);

    expect($solicitud->documento)->toBe('44556677')
        ->and($solicitud->cargo)->toBe('Analista contable')
        ->and($solicitud->empresa_id)->toBe($this->empresa->id)
        ->and($solicitud->sede_id)->toBe($sede->id);

    // Para un ingreso nuevo sí se escriben
    $nuevo = pedir($this->empleado, ['para_quien' => 'ingreso_nuevo', 'persona_nombre' => 'Luis Nuevo', 'documento' => '12345678', 'cargo' => 'Practicante']);
    expect($nuevo->documento)->toBe('12345678')->and($nuevo->cargo)->toBe('Practicante');
});

test('para uno mismo el área sale del departamento del AD y el jefe inmediato del Manager', function () {
    $otra = Area::create(['nombre' => 'Logística', 'gerente_id' => $this->gerente->id]);
    $this->empleado->update(['area_ad' => 'CONTABILIDAD', 'jefe_ad_nombre' => 'Jorge Jefe']);

    // Aunque llegue otra área, manda la del AD
    $solicitud = pedir($this->empleado, ['area_id' => $otra->id, 'supervisor' => 'Otro']);

    expect($solicitud->area_id)->toBe($this->area->id)
        ->and($solicitud->jefe_id)->toBe($this->jefe->id)
        ->and($solicitud->supervisor)->toBe('Jorge Jefe');
});

test('si el departamento del AD no coincide con ningún área, se pide elegirla', function () {
    $this->empleado->update(['area_ad' => 'Área inexistente']);

    $this->actingAs($this->empleado)->post(route('soporte.solicitudes.store'), [
        'para_quien' => 'para_mi', 'canal_notificacion' => 'teams', 'correo' => ['tipo' => 'personal'],
    ])->assertSessionHasErrors(['area_id' => 'Tu departamento en el AD (Área inexistente) no coincide con ningún área de Nexus. Elige tu área.']);

    // Elegida a mano, sí pasa
    expect(pedir($this->empleado)->area_id)->toBe($this->area->id);
});

test('un ingreso nuevo exige elegir el área', function () {
    $this->actingAs($this->empleado)->post(route('soporte.solicitudes.store'), [
        'para_quien' => 'ingreso_nuevo', 'persona_nombre' => 'Luis Nuevo', 'canal_notificacion' => 'teams', 'correo' => ['tipo' => 'personal'],
    ])->assertSessionHasErrors('area_id');
});
