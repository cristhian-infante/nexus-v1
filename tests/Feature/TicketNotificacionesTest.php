<?php

use App\Enums\EstadoTicket;
use App\Models\PerfilTecnico;
use App\Models\Ticket;
use App\Models\TicketCategoria;
use App\Models\User;
use App\Notifications\AvisoTeams;
use App\Notifications\TicketNotificacion;
use Database\Seeders\TicketsSeeder;
use Illuminate\Http\Client\Request;
use Illuminate\Notifications\AnonymousNotifiable;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Notification;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    $this->seed(TicketsSeeder::class);

    $this->empleado = User::factory()->create(['name' => 'Ana Empleada']);
    $this->empleado->givePermissionTo('soporte.tickets.crear');

    $this->tecnico = User::factory()->create(['name' => 'Tomás Técnico']);
    $this->tecnico->givePermissionTo(['soporte.tickets.crear', 'soporte.tickets.ver-todos', 'soporte.tickets.atender']);

    $this->jefe = User::factory()->create(['name' => 'Julia Jefa']);
    $this->jefe->givePermissionTo(TicketsSeeder::PERMISOS);

    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $this->hardware = TicketCategoria::where('nombre', 'Hardware')->sole();
});

function crearTicketComo(User $user): Ticket
{
    test()->actingAs($user)->post(route('soporte.tickets.store'), [
        'categoria_id' => TicketCategoria::where('nombre', 'Hardware')->value('id'),
        'titulo' => 'La laptop no enciende',
        'descripcion' => 'Desde esta mañana no prende.',
    ])->assertSessionHasNoErrors();

    return Ticket::latest('id')->first();
}

function notificado(User $user, string $tipo): bool
{
    return Notification::sent($user, TicketNotificacion::class)->contains(fn (TicketNotificacion $n) => $n->tipo === $tipo);
}

// =========================================================
//  A QUIÉN SE AVISA
// =========================================================

test('al crear: acuse para quien reportó y aviso a quienes reparten si nadie lo recibe', function () {
    Notification::fake();

    crearTicketComo($this->empleado);

    expect(notificado($this->empleado, 'creado'))->toBeTrue()
        ->and(notificado($this->jefe, 'sin_asignar'))->toBeTrue()
        ->and(notificado($this->tecnico, 'sin_asignar'))->toBeFalse();
});

test('con asignación automática se avisa al técnico, no a quienes reparten', function () {
    Notification::fake();
    $perfil = PerfilTecnico::create(['user_id' => $this->tecnico->id]);
    $perfil->categorias()->sync([$this->hardware->id]);

    crearTicketComo($this->empleado);

    expect(notificado($this->tecnico, 'asignado'))->toBeTrue()
        ->and(notificado($this->jefe, 'sin_asignar'))->toBeFalse();
});

test('la respuesta de TI avisa a quien reportó y la del usuario al técnico; la nota interna nunca al usuario', function () {
    $ticket = Ticket::factory()->asignadoA($this->tecnico)->create(['creador_id' => $this->empleado->id]);
    Notification::fake();

    $this->actingAs($this->tecnico)->post(route('soporte.tickets.comentar', $ticket), ['cuerpo' => '¿Puedes reiniciarla?']);
    expect(notificado($this->empleado, 'respuesta'))->toBeTrue()
        ->and(notificado($this->tecnico, 'respuesta'))->toBeFalse(); // nunca a quien escribió

    $this->actingAs($this->empleado)->post(route('soporte.tickets.comentar', $ticket), ['cuerpo' => 'Ya la reinicié.']);
    expect(notificado($this->tecnico, 'respuesta'))->toBeTrue();

    $this->actingAs($this->jefe)->post(route('soporte.tickets.comentar', $ticket), ['cuerpo' => 'Revisar garantía', 'es_interno' => true]);
    expect(notificado($this->tecnico, 'nota_interna'))->toBeTrue()
        ->and(notificado($this->empleado, 'nota_interna'))->toBeFalse();
});

test('resolver y pedir información avisan a quien reportó; reabrir avisa al técnico', function () {
    $ticket = Ticket::factory()->asignadoA($this->tecnico)->create(['creador_id' => $this->empleado->id]);
    Notification::fake();

    $this->actingAs($this->tecnico)->patch(route('soporte.tickets.update', $ticket), ['estado' => 'esperando_usuario']);
    expect(notificado($this->empleado, 'esperando'))->toBeTrue();

    $this->actingAs($this->tecnico)->patch(route('soporte.tickets.update', $ticket), ['estado' => 'resuelto', 'solucion' => 'Cambio de cargador.']);
    expect(notificado($this->empleado, 'resuelto'))->toBeTrue();

    $this->actingAs($this->empleado)->post(route('soporte.tickets.reabrir', $ticket), ['motivo' => 'Volvió a apagarse.']);
    expect(notificado($this->tecnico, 'reabierto'))->toBeTrue();
});

test('asignar avisa al técnico nuevo y tomar avisa a quien reportó', function () {
    $ticket = Ticket::factory()->create(['creador_id' => $this->empleado->id]);
    Notification::fake();

    $this->actingAs($this->jefe)->post(route('soporte.tickets.asignar', $ticket), ['asignado_id' => $this->tecnico->id]);
    expect(notificado($this->tecnico, 'asignado'))->toBeTrue();

    $otro = Ticket::factory()->create(['creador_id' => $this->empleado->id]);
    $this->actingAs($this->tecnico)->post(route('soporte.tickets.tomar', $otro));
    expect(notificado($this->empleado, 'en_atencion'))->toBeTrue();
});

test('el recordatorio y el cierre por silencio avisan a quien reportó', function () {
    $ticket = Ticket::factory()->resuelto()->create(['creador_id' => $this->empleado->id, 'resuelto_at' => now()->subDays(4)]);
    Notification::fake();

    $this->artisan('tickets:cerrar-resueltos');
    expect(notificado($this->empleado, 'recordatorio'))->toBeTrue();

    $this->travel(4)->days();
    $ticket->update(['resuelto_at' => now()->subDays(8)]);
    $this->artisan('tickets:cerrar-resueltos');
    expect(notificado($this->empleado, 'cerrado_silencio'))->toBeTrue();
});

test('un ticket vencido se avisa una sola vez al responsable y a quienes reparten', function () {
    $ticket = Ticket::factory()->asignadoA($this->tecnico)->create(['vence_resolucion_at' => now()->subHour()]);
    Notification::fake();

    $this->artisan('tickets:avisar-vencidos')->assertSuccessful();
    $this->artisan('tickets:avisar-vencidos');

    Notification::assertSentToTimes($this->tecnico, TicketNotificacion::class, 1);
    expect(notificado($this->jefe, 'vencido'))->toBeTrue()
        ->and($ticket->fresh()->aviso_vencimiento_at)->not->toBeNull();
});

// =========================================================
//  CANALES
// =========================================================

test('el correo sale solo en los tipos que lo ameritan', function () {
    $ticket = Ticket::factory()->create();

    expect((new TicketNotificacion($ticket, 'resuelto'))->via($this->empleado))->toBe(['database', 'mail'])
        ->and((new TicketNotificacion($ticket, 'nota_interna'))->via($this->tecnico))->toBe(['database']);

    $correo = (new TicketNotificacion($ticket, 'resuelto', 'Tomás Técnico', 'Se cambió el cargador.'))->toMail($this->empleado);
    expect($correo->subject)->toBe("[{$ticket->codigo}] Tu ticket fue resuelto")
        ->and($correo->greeting)->toBe('Hola Ana,')
        ->and($correo->actionUrl)->toBe(route('soporte.tickets.show', $ticket));
});

test('con webhook configurado, Teams recibe una tarjeta del ticket nuevo', function () {
    config(['services.teams.webhook' => 'https://teams.test/webhook']);
    Http::fake(['teams.test/*' => Http::response('', 202)]);

    crearTicketComo($this->empleado);

    Http::assertSent(fn (Request $r) => $r->url() === 'https://teams.test/webhook'
        && $r['attachments'][0]['contentType'] === 'application/vnd.microsoft.card.adaptive'
        && str_contains($r['attachments'][0]['content']['body'][0]['text'], 'Ticket sin asignar'));
});

test('sin webhook no se intenta publicar en Teams', function () {
    config(['services.teams.webhook' => null]);
    Notification::fake();

    crearTicketComo($this->empleado);

    Notification::assertNothingSentTo(new AnonymousNotifiable, AvisoTeams::class);
    Notification::assertSentOnDemandTimes(AvisoTeams::class, 0);
});

test('el transporte de Graph pide un token de aplicación y envía desde el buzón configurado', function () {
    config([
        'mail.default' => 'graph',
        'services.graph_mail' => ['sender' => 'mesadeayuda@osf.pe', 'client_id' => 'cid', 'client_secret' => 'secreto', 'tenant' => 'tenant-id'],
    ]);
    Http::fake([
        'login.microsoftonline.com/*' => Http::response(['access_token' => 'token-app', 'expires_in' => 3600]),
        'graph.microsoft.com/*' => Http::response('', 202),
    ]);

    Mail::html('<p>Hola</p>', fn ($m) => $m->to('ana@osf.pe')->subject('Prueba'));

    Http::assertSent(fn (Request $r) => str_contains($r->url(), 'tenant-id/oauth2/v2.0/token') && $r['grant_type'] === 'client_credentials');
    Http::assertSent(fn (Request $r) => $r->url() === 'https://graph.microsoft.com/v1.0/users/mesadeayuda%40osf.pe/sendMail'
        && $r->hasHeader('Authorization', 'Bearer token-app')
        && $r['message']['subject'] === 'Prueba'
        && $r['message']['body']['contentType'] === 'HTML'
        && $r['message']['toRecipients'][0]['emailAddress']['address'] === 'ana@osf.pe');
});

// =========================================================
//  CAMPANA
// =========================================================

test('la campana lista las notificaciones propias y las marca como leídas', function () {
    $ticket = Ticket::factory()->create(['creador_id' => $this->empleado->id]);
    $this->empleado->notify(new TicketNotificacion($ticket, 'resuelto', 'Tomás Técnico'));
    $this->empleado->notify(new TicketNotificacion($ticket, 'respuesta', 'Tomás Técnico'));
    $this->tecnico->notify(new TicketNotificacion($ticket, 'asignado', 'Julia Jefa'));

    $respuesta = $this->actingAs($this->empleado)->getJson(route('notificaciones.index'))
        ->assertOk()
        ->assertJsonPath('sin_leer', 2)
        ->assertJsonCount(2, 'notificaciones');

    $id = $respuesta->json('notificaciones.0.id');
    $this->actingAs($this->empleado)->postJson(route('notificaciones.leer', $id))->assertJsonPath('sin_leer', 1);

    // La de otro usuario no se puede marcar
    $ajena = $this->tecnico->notifications()->first()->id;
    $this->actingAs($this->empleado)->postJson(route('notificaciones.leer', $ajena))->assertNotFound();

    $this->actingAs($this->empleado)->postJson(route('notificaciones.leer-todas'))->assertJsonPath('sin_leer', 0);
    expect($this->tecnico->unreadNotifications()->count())->toBe(1);
});

test('el contador de la campana viaja en cada página', function () {
    $ticket = Ticket::factory()->create(['creador_id' => $this->empleado->id]);
    $this->empleado->notify(new TicketNotificacion($ticket, 'resuelto'));

    $this->actingAs($this->empleado)->get(route('soporte.tickets.index'))
        ->assertInertia(fn ($page) => $page->where('notificacionesSinLeer', 1));
});

test('los tickets resueltos por TI esperan confirmación del usuario que recibió el aviso', function () {
    $ticket = Ticket::factory()->asignadoA($this->tecnico)->create(['creador_id' => $this->empleado->id]);

    $this->actingAs($this->tecnico)->patch(route('soporte.tickets.update', $ticket), ['estado' => 'resuelto', 'solucion' => 'Listo.']);

    $aviso = $this->empleado->notifications()->sole();
    expect($aviso->data['tipo'])->toBe('resuelto')
        ->and($aviso->data['url'])->toBe(route('soporte.tickets.show', $ticket))
        ->and($ticket->fresh()->estado)->toBe(EstadoTicket::Resuelto);
});
