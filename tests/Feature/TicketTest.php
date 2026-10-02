<?php

use App\Enums\EstadoTicket;
use App\Enums\GrupoTicket;
use App\Enums\PreguntaCategoria;
use App\Enums\PrioridadTicket;
use App\Events\TicketActualizado;
use App\Models\AplicacionInterna;
use App\Models\Equipo;
use App\Models\ModuloSiga;
use App\Models\Persona;
use App\Models\Sede;
use App\Models\Ticket;
use App\Models\TicketAdjunto;
use App\Models\TicketCategoria;
use App\Models\User;
use Database\Seeders\TicketsSeeder;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Broadcast;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Storage;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    Storage::fake(TicketAdjunto::DISCO);
    $this->seed(TicketsSeeder::class);

    $this->empleado = User::factory()->create(['name' => 'Ana Empleada']);
    $this->empleado->givePermissionTo('soporte.tickets.crear');

    $this->tecnico = User::factory()->create(['name' => 'Tomás Técnico']);
    $this->tecnico->givePermissionTo(['soporte.tickets.crear', 'soporte.tickets.ver-todos', 'soporte.tickets.atender']);

    $this->jefe = User::factory()->create(['name' => 'Julia Jefa']);
    $this->jefe->givePermissionTo(TicketsSeeder::PERMISOS);

    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $this->hardware = TicketCategoria::where('nombre', 'Hardware')->sole();
    $this->siga = TicketCategoria::where('nombre', 'SIGA')->sole();
});

function datosTicket(array $datos = []): array
{
    return array_merge([
        'categoria_id' => TicketCategoria::where('nombre', 'Hardware')->value('id'),
        'titulo' => 'La laptop no enciende',
        'descripcion' => 'Desde esta mañana no prende aunque esté cargada.',
    ], $datos);
}

// =========================================================
//  CREACIÓN Y NUMERACIÓN
// =========================================================

test('un empleado registra un ticket con la prioridad de la categoría y la sede de su persona', function () {
    $sede = Sede::create(['nombre' => 'Paita']);
    $persona = Persona::create(['numero_documento' => '70382140', 'nombres' => 'Ana', 'apellidos' => 'Empleada', 'sede_id' => $sede->id]);
    $this->empleado->update(['persona_id' => $persona->id]);
    $this->hardware->update(['prioridad_defecto' => PrioridadTicket::Alta]);

    $respuesta = $this->actingAs($this->empleado)->post(route('soporte.tickets.store'), datosTicket());

    $ticket = Ticket::sole();
    $respuesta->assertRedirect(route('soporte.tickets.show', $ticket));
    expect($ticket->codigo)->toBe('TK-00001')
        ->and($ticket->estado)->toBe(EstadoTicket::Nuevo)
        ->and($ticket->prioridad)->toBe(PrioridadTicket::Alta)
        ->and($ticket->sede_id)->toBe($sede->id)
        ->and($ticket->creador_id)->toBe($this->empleado->id)
        ->and($ticket->historial()->where('campo', 'creado')->exists())->toBeTrue();
});

test('cada grupo lleva su propio correlativo: TK para soporte y SA para SIGA y Apps', function () {
    $this->actingAs($this->empleado);

    $this->post(route('soporte.tickets.store'), datosTicket());
    $this->post(route('soporte.tickets.store'), datosTicket(['categoria_id' => $this->siga->id]));
    $this->post(route('soporte.tickets.store'), datosTicket());

    expect(Ticket::orderBy('id')->get()->pluck('codigo')->all())->toBe(['TK-00001', 'SA-00001', 'TK-00002']);
});

test('el grupo queda estampado aunque la categoría cambie de grupo después', function () {
    $this->actingAs($this->empleado)->post(route('soporte.tickets.store'), datosTicket());

    $this->hardware->update(['grupo' => GrupoTicket::Apps]);

    expect(Ticket::sole()->fresh()->codigo)->toBe('TK-00001');
});

test('los datos de SIGA solo se guardan en categorías que los preguntan', function () {
    $modulo = ModuloSiga::where('nombre', 'Tesorería & Pagos')->sole();
    $this->actingAs($this->empleado);

    $this->post(route('soporte.tickets.store'), datosTicket(['modulo_siga_id' => $modulo->id, 'actualizacion_siga' => 'erp']));
    $this->post(route('soporte.tickets.store'), datosTicket(['categoria_id' => $this->siga->id, 'modulo_siga_id' => $modulo->id, 'actualizacion_siga' => 'test']));

    [$hardware, $siga] = Ticket::orderBy('id')->get();
    expect($hardware->modulo_siga_id)->toBeNull()
        ->and($hardware->actualizacion_siga)->toBeNull()
        ->and($siga->modulo_siga_id)->toBe($modulo->id)
        ->and($siga->actualizacion_siga->value)->toBe('test');
});

test('un ticket de una aplicación con responsable se asigna directo a quien la mantiene', function () {
    $categoria = TicketCategoria::where('pregunta', PreguntaCategoria::Aplicacion)->sole();
    $app = AplicacionInterna::create(['nombre' => 'App de Inventario', 'responsable_id' => $this->tecnico->id]);

    $this->actingAs($this->empleado)->post(route('soporte.tickets.store'), datosTicket([
        'categoria_id' => $categoria->id,
        'aplicacion_interna_id' => $app->id,
    ]));

    $ticket = Ticket::sole();
    expect($ticket->asignado_id)->toBe($this->tecnico->id)
        ->and($ticket->codigo)->toBe('SA-00001');
});

test('quien reporta solo puede vincular un equipo que tenga asignado', function () {
    $this->actingAs($this->empleado)
        ->post(route('soporte.tickets.store'), datosTicket(['equipo_id' => 999]))
        ->assertSessionHasErrors(['equipo_id' => 'Solo puedes vincular un equipo que tengas asignado.']);

    expect(Ticket::count())->toBe(0);
});

test('sin el permiso de crear no se puede reportar', function () {
    $sinPermiso = User::factory()->create();

    $this->actingAs($sinPermiso)->get(route('soporte.tickets.create'))->assertForbidden();
    $this->actingAs($sinPermiso)->post(route('soporte.tickets.store'), datosTicket())->assertForbidden();
});

test('los adjuntos se guardan en el disco privado y solo los descarga quien puede ver el ticket', function () {
    $this->actingAs($this->empleado)->post(route('soporte.tickets.store'), datosTicket([
        'adjuntos' => [UploadedFile::fake()->image('pantalla.png')],
    ]));

    $adjunto = TicketAdjunto::sole();
    Storage::disk(TicketAdjunto::DISCO)->assertExists($adjunto->ruta);
    expect($adjunto->ruta)->toStartWith("tickets/{$adjunto->ticket_id}/")
        ->and($adjunto->nombre_original)->toBe('pantalla.png');

    $url = route('soporte.tickets.adjuntos.show', [$adjunto->ticket_id, $adjunto->id]);
    // Se muestra en el visor del ticket; con ?descargar=1 se descarga
    expect($this->actingAs($this->empleado)->get($url)->assertOk()->headers->get('Content-Disposition'))->toStartWith('inline')
        ->and($this->actingAs($this->empleado)->get($url.'?descargar=1')->headers->get('Content-Disposition'))->toStartWith('attachment');
    $this->actingAs($this->tecnico)->get($url)->assertOk();
    $this->actingAs(tap(User::factory()->create())->givePermissionTo('soporte.tickets.crear'))->get($url)->assertForbidden();
});

test('rechaza adjuntos de tipos no permitidos', function () {
    $this->actingAs($this->empleado)
        ->post(route('soporte.tickets.store'), datosTicket(['adjuntos' => [UploadedFile::fake()->create('virus.exe', 10)]]))
        ->assertSessionHasErrors('adjuntos.0');
});

// =========================================================
//  VISIBILIDAD
// =========================================================

test('el empleado solo ve sus tickets; TI ve todos', function () {
    $propio = Ticket::factory()->create(['creador_id' => $this->empleado->id]);
    $ajeno = Ticket::factory()->create();

    $this->actingAs($this->empleado)->get(route('soporte.tickets.index'))
        ->assertInertia(fn ($page) => $page
            ->component('soporte/tickets/Index')
            ->has('tickets.data', 1)
            ->where('tickets.data.0.id', $propio->id)
            ->where('esTi', false));

    $this->actingAs($this->empleado)->get(route('soporte.tickets.show', $ajeno))->assertForbidden();

    $this->actingAs($this->tecnico)->get(route('soporte.tickets.index'))
        ->assertInertia(fn ($page) => $page->has('tickets.data', 2)->where('esTi', true));
});

test('la bandeja busca por código y filtra los sin asignar', function () {
    Ticket::factory()->count(2)->create();
    $asignado = Ticket::factory()->asignadoA($this->tecnico)->create();

    $this->actingAs($this->tecnico)->get(route('soporte.tickets.index', ['search' => 'TK-00003']))
        ->assertInertia(fn ($page) => $page->has('tickets.data', 1)->where('tickets.data.0.id', $asignado->id));

    $this->actingAs($this->tecnico)->get(route('soporte.tickets.index', ['vista' => 'sin_asignar']))
        ->assertInertia(fn ($page) => $page->has('tickets.data', 2)->where('resumen.sin_asignar', 2)->where('resumen.asignados', 1));
});

test('las notas internas no las ve quien reportó', function () {
    $ticket = Ticket::factory()->asignadoA($this->tecnico)->create(['creador_id' => $this->empleado->id]);

    $this->actingAs($this->tecnico)->post(route('soporte.tickets.comentar', $ticket), ['cuerpo' => 'Revisar garantía', 'es_interno' => true]);
    $this->actingAs($this->tecnico)->post(route('soporte.tickets.comentar', $ticket), ['cuerpo' => '¿Puedes reiniciar el equipo?']);

    $this->actingAs($this->empleado)->get(route('soporte.tickets.show', $ticket))
        ->assertInertia(fn ($page) => $page
            ->component('soporte/tickets/Show')
            ->has('comentarios', 1)
            ->where('comentarios.0.cuerpo', '¿Puedes reiniciar el equipo?')
            ->where('comentarios.0.es_de_quien_reporto', false)
            ->where('puede.gestionar', false)
            ->where('puede.comentar', true));

    $this->actingAs($this->tecnico)->get(route('soporte.tickets.show', $ticket))
        ->assertInertia(fn ($page) => $page->has('comentarios', 2)->where('puede.gestionar', true));

    // El contador de la bandeja no cuenta las notas internas
    $this->actingAs($this->empleado)->get(route('soporte.tickets.index'))
        ->assertInertia(fn ($page) => $page->where('tickets.data.0.respuestas_count', 1));
});

test('quien reportó no puede escribir notas internas ni descargar sus adjuntos', function () {
    $ticket = Ticket::factory()->asignadoA($this->tecnico)->create(['creador_id' => $this->empleado->id]);

    $this->actingAs($this->empleado)
        ->post(route('soporte.tickets.comentar', $ticket), ['cuerpo' => 'intento', 'es_interno' => true])
        ->assertForbidden();

    $this->actingAs($this->tecnico)->post(route('soporte.tickets.comentar', $ticket), [
        'es_interno' => true,
        'adjuntos' => [UploadedFile::fake()->create('licencia.pdf', 20, 'application/pdf')],
    ]);

    $adjunto = TicketAdjunto::sole();
    $this->actingAs($this->empleado)->get(route('soporte.tickets.adjuntos.show', [$ticket, $adjunto]))->assertForbidden();
    $this->actingAs($this->tecnico)->get(route('soporte.tickets.adjuntos.show', [$ticket, $adjunto]))->assertOk();
});

// =========================================================
//  ATENCIÓN
// =========================================================

test('un técnico ve un ticket ajeno pero solo gestiona los que tiene asignados', function () {
    $ticket = Ticket::factory()->asignadoA($this->jefe)->create();

    $this->actingAs($this->tecnico)->get(route('soporte.tickets.show', $ticket))->assertOk();
    $this->actingAs($this->tecnico)
        ->patch(route('soporte.tickets.update', $ticket), ['prioridad' => 'alta'])
        ->assertForbidden();
});

test('un técnico toma un ticket sin asignar y pasa a en progreso', function () {
    $ticket = Ticket::factory()->create();

    $this->actingAs($this->tecnico)->post(route('soporte.tickets.tomar', $ticket))->assertRedirect();

    $ticket->refresh();
    expect($ticket->asignado_id)->toBe($this->tecnico->id)
        ->and($ticket->estado)->toBe(EstadoTicket::EnProgreso)
        ->and($ticket->historial()->pluck('campo')->all())->toContain('asignado', 'estado');

    // Ya tomado, nadie más puede tomarlo
    $this->actingAs($this->jefe)->post(route('soporte.tickets.tomar', $ticket))->assertForbidden();
});

test('no se marca resuelto sin registrar la solución', function () {
    $ticket = Ticket::factory()->asignadoA($this->tecnico)->create();

    $this->actingAs($this->tecnico)
        ->patch(route('soporte.tickets.update', $ticket), ['estado' => 'resuelto'])
        ->assertSessionHasErrors('solucion');
    expect($ticket->fresh()->estado)->toBe(EstadoTicket::EnProgreso);

    $this->actingAs($this->tecnico)
        ->patch(route('soporte.tickets.update', $ticket), ['estado' => 'resuelto', 'solucion' => 'Se cambió el cargador.'])
        ->assertSessionHasNoErrors();

    $ticket->refresh();
    expect($ticket->estado)->toBe(EstadoTicket::Resuelto)
        ->and($ticket->solucion)->toBe('Se cambió el cargador.')
        ->and($ticket->resuelto_at)->not->toBeNull();
});

test('el técnico no cierra: eso lo hace quien reportó o quien reparte', function () {
    $ticket = Ticket::factory()->asignadoA($this->tecnico)->resuelto()->create();

    $this->actingAs($this->tecnico)
        ->patch(route('soporte.tickets.update', $ticket), ['estado' => 'cerrado'])
        ->assertSessionHasErrors('estado');
    expect($ticket->fresh()->estado)->toBe(EstadoTicket::Resuelto);

    $this->actingAs($this->jefe)->patch(route('soporte.tickets.update', $ticket), ['estado' => 'cerrado']);
    expect($ticket->fresh()->estado)->toBe(EstadoTicket::Cerrado)
        ->and($ticket->fresh()->cerrado_at)->not->toBeNull();
});

test('solo quien reparte asigna, y solo a técnicos', function () {
    $ticket = Ticket::factory()->create();

    $this->actingAs($this->jefe)
        ->patch(route('soporte.tickets.update', $ticket), ['asignado_id' => $this->empleado->id])
        ->assertSessionHasErrors('asignado_id');

    $this->actingAs($this->jefe)->patch(route('soporte.tickets.update', $ticket), ['asignado_id' => $this->tecnico->id]);
    expect($ticket->fresh()->asignado_id)->toBe($this->tecnico->id);

    // El técnico asignado gestiona, pero su intento de reasignar se ignora
    $this->actingAs($this->tecnico)->patch(route('soporte.tickets.update', $ticket), ['asignado_id' => $this->jefe->id, 'prioridad' => 'alta']);
    expect($ticket->fresh()->asignado_id)->toBe($this->tecnico->id)
        ->and($ticket->fresh()->prioridad)->toBe(PrioridadTicket::Alta);
});

test('si el usuario responde mientras TI lo espera, el ticket vuelve a atención', function () {
    $ticket = Ticket::factory()->asignadoA($this->tecnico)->create([
        'creador_id' => $this->empleado->id,
        'estado' => EstadoTicket::EsperandoUsuario,
    ]);

    $this->actingAs($this->empleado)->post(route('soporte.tickets.comentar', $ticket), ['cuerpo' => 'Ya lo reinicié y sigue igual.']);

    expect($ticket->fresh()->estado)->toBe(EstadoTicket::EnProgreso);
});

test('un comentario vacío y sin adjuntos se rechaza', function () {
    $ticket = Ticket::factory()->create(['creador_id' => $this->empleado->id]);

    $this->actingAs($this->empleado)
        ->post(route('soporte.tickets.comentar', $ticket), ['cuerpo' => '   '])
        ->assertSessionHasErrors('cuerpo');
});

// =========================================================
//  CONFIRMACIÓN Y REAPERTURA
// =========================================================

test('quien reportó confirma la solución y eso cierra el ticket', function () {
    $ticket = Ticket::factory()->resuelto()->create(['creador_id' => $this->empleado->id]);

    $this->actingAs($this->empleado)->get(route('soporte.tickets.show', $ticket))
        ->assertInertia(fn ($page) => $page->where('puede.confirmar', true)->where('puede.comentar', false));

    $this->actingAs($this->empleado)->post(route('soporte.tickets.confirmar', $ticket))->assertRedirect();

    expect($ticket->fresh()->estado)->toBe(EstadoTicket::Cerrado);
    $this->actingAs($this->empleado)->post(route('soporte.tickets.confirmar', $ticket))->assertForbidden();
});

test('solo quien reportó confirma', function () {
    $ticket = Ticket::factory()->asignadoA($this->tecnico)->resuelto()->create();

    $this->actingAs($this->tecnico)->post(route('soporte.tickets.confirmar', $ticket))->assertForbidden();
});

test('reabrir exige el motivo y devuelve el ticket a atención con el motivo como comentario', function () {
    $ticket = Ticket::factory()->asignadoA($this->tecnico)->cerrado()->create(['creador_id' => $this->empleado->id]);

    $this->actingAs($this->empleado)
        ->post(route('soporte.tickets.reabrir', $ticket), ['motivo' => ''])
        ->assertSessionHasErrors('motivo');

    $this->actingAs($this->empleado)->post(route('soporte.tickets.reabrir', $ticket), ['motivo' => 'Volvió a apagarse sola.']);

    $ticket->refresh();
    expect($ticket->estado)->toBe(EstadoTicket::EnProgreso)
        ->and($ticket->resuelto_at)->toBeNull()
        ->and($ticket->cerrado_at)->toBeNull()
        ->and($ticket->solucion)->not->toBeNull()
        ->and($ticket->comentarios()->sole()->cuerpo)->toBe('[Ticket reabierto] Volvió a apagarse sola.');
});

test('no se reabre un ticket que sigue en atención', function () {
    $ticket = Ticket::factory()->create(['creador_id' => $this->empleado->id]);

    $this->actingAs($this->empleado)
        ->post(route('soporte.tickets.reabrir', $ticket), ['motivo' => 'Sigue fallando.'])
        ->assertForbidden();
});

// =========================================================
//  SEEDER
// =========================================================

test('el seeder crea el rol Desarrollador y suma permisos sin quitar los que ya tenían los roles', function () {
    Permission::firstOrCreate(['name' => 'inventario.equipos.ver', 'guard_name' => 'web']);
    $jefeTi = Role::create(['name' => 'Jefe TI', 'guard_name' => 'web']);
    $jefeTi->givePermissionTo('inventario.equipos.ver');

    $this->seed(TicketsSeeder::class);
    $this->seed(TicketsSeeder::class);

    expect($jefeTi->fresh()->hasPermissionTo('inventario.equipos.ver'))->toBeTrue()
        ->and($jefeTi->fresh()->hasPermissionTo('soporte.tickets.repartir'))->toBeTrue()
        ->and(Role::findByName('Desarrollador')->hasPermissionTo('soporte.tickets.atender'))->toBeTrue()
        ->and(TicketCategoria::count())->toBe(6)
        ->and(ModuloSiga::count())->toBe(11);
});

// =========================================================
//  TIEMPO REAL
// =========================================================

test('cada cambio avisa por los canales del ticket, de TI y de quien reportó, sin enviar el contenido', function () {
    Event::fake([TicketActualizado::class]);
    $ticket = Ticket::factory()->asignadoA($this->tecnico)->create(['creador_id' => $this->empleado->id]);

    $this->actingAs($this->tecnico)->post(route('soporte.tickets.comentar', $ticket), ['cuerpo' => 'Dato confidencial']);

    Event::assertDispatched(TicketActualizado::class, function (TicketActualizado $evento) use ($ticket) {
        $canales = array_map(fn ($c) => $c->name, $evento->broadcastOn());

        return $evento->accion === 'comentado'
            && $evento->actorId === $this->tecnico->id
            && $canales === ["private-tickets.{$ticket->id}", 'private-soporte.tickets', "private-App.Models.User.{$this->empleado->id}"]
            && ! str_contains(json_encode($evento->broadcastWith()), 'Dato confidencial');
    });
});

test('una nota interna solo avisa a TI', function () {
    Event::fake([TicketActualizado::class]);
    $ticket = Ticket::factory()->asignadoA($this->tecnico)->create(['creador_id' => $this->empleado->id]);

    $this->actingAs($this->tecnico)->post(route('soporte.tickets.comentar', $ticket), ['cuerpo' => 'Revisar', 'es_interno' => true]);

    Event::assertDispatched(TicketActualizado::class, fn (TicketActualizado $evento) => $evento->accion === 'nota_interna'
        && array_map(fn ($c) => $c->name, $evento->broadcastOn()) === ["private-tickets.{$ticket->id}.ti", 'private-soporte.tickets']);
});

test('crear, gestionar, tomar, confirmar y reabrir también avisan', function () {
    Event::fake([TicketActualizado::class]);

    $this->actingAs($this->empleado)->post(route('soporte.tickets.store'), datosTicket());
    $ticket = Ticket::sole();
    $this->actingAs($this->tecnico)->post(route('soporte.tickets.tomar', $ticket));
    $this->actingAs($this->tecnico)->patch(route('soporte.tickets.update', $ticket), ['estado' => 'resuelto', 'solucion' => 'Listo.']);
    $this->actingAs($this->empleado)->post(route('soporte.tickets.reabrir', $ticket), ['motivo' => 'Sigue fallando.']);

    $acciones = Event::dispatched(TicketActualizado::class)->map(fn ($e) => $e[0]->accion)->all();
    expect($acciones)->toBe(['creado', 'tomado', 'gestionado', 'reabierto']);
});

test('los canales privados de tickets respetan los permisos', function () {
    $ticket = Ticket::factory()->create(['creador_id' => $this->empleado->id]);
    $otro = tap(User::factory()->create())->givePermissionTo('soporte.tickets.crear');
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $autoriza = function (User $user, string $canal, array $parametros = []): bool {
        $callback = Broadcast::driver()->getChannels()->get($canal);

        return (bool) $callback($user, ...$parametros);
    };

    expect($autoriza($this->empleado, 'tickets.{ticket}', [$ticket]))->toBeTrue()
        ->and($autoriza($otro, 'tickets.{ticket}', [$ticket]))->toBeFalse()
        ->and($autoriza($this->empleado, 'tickets.{ticket}.ti', [$ticket]))->toBeFalse()
        ->and($autoriza($this->tecnico, 'tickets.{ticket}.ti', [$ticket]))->toBeTrue()
        ->and($autoriza($this->empleado, 'soporte.tickets'))->toBeFalse()
        ->and($autoriza($this->tecnico, 'soporte.tickets'))->toBeTrue();
});

test('si Reverb no responde, comentar funciona igual y el error solo queda en el log', function () {
    config([
        'broadcasting.default' => 'reverb',
        'broadcasting.connections.reverb.key' => 'llave',
        'broadcasting.connections.reverb.secret' => 'secreto',
        'broadcasting.connections.reverb.app_id' => '1',
        // Puerto sin servidor: la conexión se rechaza de inmediato
        'broadcasting.connections.reverb.options' => ['host' => '127.0.0.1', 'port' => 1, 'scheme' => 'http', 'useTLS' => false],
    ]);
    $ticket = Ticket::factory()->create(['creador_id' => $this->empleado->id]);

    $this->actingAs($this->empleado)
        ->post(route('soporte.tickets.comentar', $ticket), ['cuerpo' => 'Sigue igual.'])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    expect($ticket->comentarios()->count())->toBe(1);
});

// =========================================================
//  EQUIPO VINCULADO
// =========================================================

test('TI busca equipos por etiqueta o serie; el empleado no puede usar el buscador', function () {
    Equipo::create(['etiqueta' => 'OSF-LAP-0012', 'numero_serie' => 'PF3XYZ']);
    Equipo::create(['etiqueta' => 'OSF-IMP-0003', 'numero_serie' => 'IMP999']);

    $this->actingAs($this->tecnico)->getJson(route('soporte.tickets.equipos', ['q' => 'lap']))
        ->assertOk()->assertJsonCount(1)->assertJsonPath('0.etiqueta', 'OSF-LAP-0012');
    $this->actingAs($this->tecnico)->getJson(route('soporte.tickets.equipos', ['q' => 'IMP999']))
        ->assertJsonPath('0.etiqueta', 'OSF-IMP-0003');
    $this->actingAs($this->tecnico)->getJson(route('soporte.tickets.equipos', ['q' => 'o']))->assertExactJson([]);

    $this->actingAs($this->empleado)->getJson(route('soporte.tickets.equipos', ['q' => 'lap']))->assertForbidden();
});

test('quien gestiona vincula y desvincula el equipo, y queda en el historial', function () {
    $equipo = Equipo::create(['etiqueta' => 'OSF-LAP-0012']);
    $ticket = Ticket::factory()->asignadoA($this->tecnico)->create();

    $this->actingAs($this->tecnico)->patch(route('soporte.tickets.update', $ticket), ['equipo_id' => $equipo->id])->assertSessionHasNoErrors();
    expect($ticket->fresh()->equipo_id)->toBe($equipo->id)
        ->and($ticket->historial()->where('campo', 'equipo')->value('valor_nuevo'))->toBe('OSF-LAP-0012');

    $this->actingAs($this->tecnico)->patch(route('soporte.tickets.update', $ticket), ['equipo_id' => '']);
    expect($ticket->fresh()->equipo_id)->toBeNull();

    $this->actingAs($this->tecnico)->patch(route('soporte.tickets.update', $ticket), ['equipo_id' => 999])->assertSessionHasErrors('equipo_id');
});

// =========================================================
//  ASIGNAR (quien reparte)
// =========================================================

test('quien reparte asigna, reasigna y quita el responsable desde la cabecera o la bandeja', function () {
    Event::fake([TicketActualizado::class]);
    $ticket = Ticket::factory()->create();

    $this->actingAs($this->jefe)->post(route('soporte.tickets.asignar', $ticket), ['asignado_id' => $this->tecnico->id])
        ->assertSessionHasNoErrors()
        ->assertInertiaFlash('toast.message', "{$ticket->codigo} asignado a Tomás Técnico.");
    expect($ticket->fresh()->asignado_id)->toBe($this->tecnico->id)
        ->and($ticket->historial()->where('campo', 'asignado')->value('valor_nuevo'))->toBe('Tomás Técnico');

    $this->actingAs($this->jefe)->post(route('soporte.tickets.asignar', $ticket), ['asignado_id' => null]);
    expect($ticket->fresh()->asignado_id)->toBeNull();

    Event::assertDispatched(TicketActualizado::class, fn ($e) => $e->accion === 'asignado');
});

test('solo se asigna a técnicos, y solo lo hace quien reparte', function () {
    $ticket = Ticket::factory()->create();

    $this->actingAs($this->jefe)->post(route('soporte.tickets.asignar', $ticket), ['asignado_id' => $this->empleado->id])
        ->assertSessionHasErrors(['asignado_id' => 'Solo se puede asignar a un técnico activo de TI.']);

    // El técnico no reparte: puede tomar el ticket, pero no asignarlo a otro
    $this->actingAs($this->tecnico)->post(route('soporte.tickets.asignar', $ticket), ['asignado_id' => $this->jefe->id])->assertForbidden();
});

test('la bandeja entrega la lista de técnicos solo a quien reparte', function () {
    Ticket::factory()->create();

    $this->actingAs($this->jefe)->get(route('soporte.tickets.index'))
        ->assertInertia(fn ($page) => $page->where('puedeRepartir', true)->has('tecnicos', 2));

    $this->actingAs($this->tecnico)->get(route('soporte.tickets.index'))
        ->assertInertia(fn ($page) => $page->where('puedeRepartir', false)->has('tecnicos', 0));
});

test('los adjuntos de tickets van al disco privado fuera del proyecto y no a la carpeta pública', function () {
    $carpeta = fn (string $disco) => rtrim(strtr((string) config("filesystems.disks.{$disco}.root"), DIRECTORY_SEPARATOR, '/'), '/').'/';
    $privado = $carpeta('uploads_privados');
    $publico = $carpeta('uploads');

    // La carpeta de uploads se publica entera en /uploads: lo privado no puede quedar dentro
    expect(TicketAdjunto::DISCO)->toBe('uploads_privados')
        ->and(str_starts_with($privado, $publico))->toBeFalse()
        ->and(config('filesystems.disks.uploads_privados.serve'))->toBeFalse();
});
