<?php

use App\Enums\EstadoTicket;
use App\Models\AplicacionInterna;
use App\Models\PerfilTecnico;
use App\Models\Persona;
use App\Models\Sede;
use App\Models\Ticket;
use App\Models\TicketCategoria;
use App\Models\User;
use App\Models\Zona;
use Database\Seeders\TicketsSeeder;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    $this->seed(TicketsSeeder::class);

    $this->norte = Zona::where('nombre', 'Norte')->sole();
    $this->centro = Zona::where('nombre', 'Centro')->sole();
    $this->paita = Sede::create(['nombre' => 'Planta Paita', 'zona_id' => $this->norte->id]);
    $this->surco = Sede::create(['nombre' => 'Oficina Surco 2', 'zona_id' => $this->centro->id]);

    $this->hardware = TicketCategoria::where('nombre', 'Hardware')->sole();
    $this->siga = TicketCategoria::where('nombre', 'SIGA')->sole();

    $this->empleado = User::factory()->create();
    $this->empleado->givePermissionTo('soporte.tickets.crear');

    $this->jefe = User::factory()->create();
    $this->jefe->givePermissionTo(TicketsSeeder::PERMISOS);

    app(PermissionRegistrar::class)->forgetCachedPermissions();
});

/** Técnico con su cobertura: zonas (vacío = todas) y categorías. */
function tecnico(string $nombre, array $zonas, array $categorias, bool $disponible = true): User
{
    $user = User::factory()->create(['name' => $nombre]);
    $user->givePermissionTo(['soporte.tickets.crear', 'soporte.tickets.ver-todos', 'soporte.tickets.atender']);
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $perfil = PerfilTecnico::create(['user_id' => $user->id, 'disponible' => $disponible]);
    $perfil->zonas()->sync(collect($zonas)->pluck('id'));
    $perfil->categorias()->sync(collect($categorias)->pluck('id'));

    return $user;
}

function reportar(User $user, TicketCategoria $categoria, ?Sede $sede, array $extra = []): Ticket
{
    test()->actingAs($user)->post(route('soporte.tickets.store'), [
        'categoria_id' => $categoria->id,
        'titulo' => 'No funciona el equipo',
        'descripcion' => 'Desde esta mañana no enciende.',
        'sede_id' => $sede?->id,
        ...$extra,
    ])->assertSessionHasNoErrors();

    return Ticket::latest('id')->first();
}

// =========================================================
//  ASIGNACIÓN AUTOMÁTICA
// =========================================================

test('asigna al técnico que cubre la zona de la sede y la categoría', function () {
    $luis = tecnico('Luis', [$this->norte], [$this->hardware]);
    tecnico('Joan', [$this->centro], [$this->hardware]);

    $ticket = reportar($this->empleado, $this->hardware, $this->paita);

    expect($ticket->asignado_id)->toBe($luis->id)
        ->and($ticket->historial()->where('campo', 'asignado')->whereNull('usuario_id')->value('valor_nuevo'))->toBe('Luis');
});

test('entre varios candidatos gana el de menos tickets activos', function () {
    $luis = tecnico('Luis', [$this->norte], [$this->hardware]);
    $cristhian = tecnico('Cristhian', [$this->norte], [$this->hardware]);
    Ticket::factory()->count(2)->asignadoA($luis)->create();
    Ticket::factory()->asignadoA($cristhian)->resuelto()->create(); // resuelto: no cuenta como carga

    expect(reportar($this->empleado, $this->hardware, $this->paita)->asignado_id)->toBe($cristhian->id);
});

test('no asigna a técnicos no disponibles, sin la categoría ni a quien reportó', function () {
    tecnico('De vacaciones', [$this->norte], [$this->hardware], disponible: false);
    tecnico('Solo SIGA', [$this->norte], [$this->siga]);
    $luis = tecnico('Luis', [$this->norte], [$this->hardware]);

    // Luis es el único que cubre: recibe el ticket del empleado, pero no el que él mismo reporta
    expect(reportar($this->empleado, $this->hardware, $this->paita)->asignado_id)->toBe($luis->id)
        ->and(reportar($luis, $this->hardware, $this->paita)->asignado_id)->toBeNull();
});

test('un técnico sin zonas cubre todas, incluso tickets sin sede', function () {
    $andy = tecnico('Andy', [], [$this->siga]);

    expect(reportar($this->empleado, $this->siga, $this->surco)->asignado_id)->toBe($andy->id)
        ->and(reportar($this->empleado, $this->siga, null)->asignado_id)->toBe($andy->id);
});

test('la aplicación con responsable manda sobre el reparto por zona', function () {
    tecnico('Andy', [], [TicketCategoria::where('nombre', 'Aplicaciones Web y Móviles')->sole()]);
    $brecia = tecnico('Brecia', [], []);
    $app = AplicacionInterna::create(['nombre' => 'App Inventario', 'responsable_id' => $brecia->id]);

    $ticket = reportar($this->empleado, TicketCategoria::where('nombre', 'Aplicaciones Web y Móviles')->sole(), null, ['aplicacion_interna_id' => $app->id]);

    expect($ticket->asignado_id)->toBe($brecia->id);
});

test('la sede del ticket sale de la persona si no se indica', function () {
    $luis = tecnico('Luis', [$this->norte], [$this->hardware]);
    $persona = Persona::create(['numero_documento' => '44556677', 'nombres' => 'Ana', 'apellidos' => 'Paz', 'sede_id' => $this->paita->id]);
    $this->empleado->update(['persona_id' => $persona->id]);

    expect(reportar($this->empleado, $this->hardware, null)->asignado_id)->toBe($luis->id);
});

// =========================================================
//  PLAZOS (SLA)
// =========================================================

test('al crear calcula los plazos según la prioridad de la categoría', function () {
    $this->travelTo('2026-10-01 09:00:00');
    $this->hardware->update(['prioridad_defecto' => 'alta']); // alta: 4 h respuesta, 8 h resolución

    $ticket = reportar($this->empleado, $this->hardware, $this->paita);

    expect($ticket->vence_respuesta_at->format('Y-m-d H:i'))->toBe('2026-10-01 13:00')
        ->and($ticket->vence_resolucion_at->format('Y-m-d H:i'))->toBe('2026-10-01 17:00');
});

test('cambiar la prioridad recalcula los plazos', function () {
    $this->travelTo('2026-10-01 09:00:00');
    $ticket = reportar($this->empleado, $this->hardware, $this->paita); // media: 8 h / 24 h
    $ticket->update(['asignado_id' => $this->jefe->id]);

    $this->actingAs($this->jefe)->patch(route('soporte.tickets.update', $ticket), ['prioridad' => 'critica']);

    expect($ticket->fresh()->vence_resolucion_at->format('Y-m-d H:i'))->toBe('2026-10-01 13:00');
});

test('mientras se espera al usuario el reloj se detiene y el plazo se corre lo que duró la pausa', function () {
    $this->travelTo('2026-10-01 09:00:00');
    $ticket = reportar($this->empleado, $this->hardware, $this->paita); // resolución: 10-02 09:00
    $ticket->update(['asignado_id' => $this->jefe->id]);

    $this->travelTo('2026-10-01 10:00:00');
    $this->actingAs($this->jefe)->patch(route('soporte.tickets.update', $ticket), ['estado' => 'esperando_usuario']);
    expect($ticket->fresh()->pausado_desde)->not->toBeNull();

    // El usuario contesta 5 horas después: el ticket vuelve a atención y el plazo se corre 5 h
    $this->travelTo('2026-10-01 15:00:00');
    $this->actingAs($this->empleado)->post(route('soporte.tickets.comentar', $ticket), ['cuerpo' => 'Ya lo probé.']);

    $ticket->refresh();
    expect($ticket->estado)->toBe(EstadoTicket::EnProgreso)
        ->and($ticket->pausado_desde)->toBeNull()
        ->and($ticket->segundos_en_pausa)->toBe(5 * 3600)
        ->and($ticket->vence_resolucion_at->format('Y-m-d H:i'))->toBe('2026-10-02 14:00');
});

test('la primera respuesta es el primer mensaje público de TI, no el del usuario ni una nota interna', function () {
    $ticket = reportar($this->empleado, $this->hardware, $this->paita);
    $ticket->update(['asignado_id' => $this->jefe->id]);

    $this->actingAs($this->empleado)->post(route('soporte.tickets.comentar', $ticket), ['cuerpo' => 'Es urgente']);
    $this->actingAs($this->jefe)->post(route('soporte.tickets.comentar', $ticket), ['cuerpo' => 'Revisar', 'es_interno' => true]);
    expect($ticket->fresh()->primera_respuesta_at)->toBeNull();

    $this->actingAs($this->jefe)->post(route('soporte.tickets.comentar', $ticket), ['cuerpo' => 'Voy en camino']);
    expect($ticket->fresh()->primera_respuesta_at)->not->toBeNull();
});

test('el detalle y la bandeja muestran el estado del plazo; los vencidos tienen su bandeja', function () {
    $this->travelTo('2026-10-01 09:00:00');
    $ticket = reportar($this->empleado, $this->hardware, $this->paita); // media: resolución en 24 h

    $this->travelTo('2026-10-02 04:00:00'); // quedan 5 h de 24 (menos del 25 %): por vencer
    $this->actingAs($this->jefe)->get(route('soporte.tickets.show', $ticket))
        ->assertInertia(fn ($page) => $page
            ->where('ticket.sla_detalle.resolucion.estado', 'por_vencer')
            ->where('ticket.sla_detalle.respuesta.estado', 'vencida'));

    $this->travelTo('2026-10-02 10:00:00');
    $this->actingAs($this->jefe)->get(route('soporte.tickets.index', ['vista' => 'vencidos']))
        ->assertInertia(fn ($page) => $page
            ->has('tickets.data', 1)
            ->where('tickets.data.0.sla.estado', 'vencida')
            ->where('resumen.vencidos', 1));
});

test('resolver dentro del plazo lo marca cumplido', function () {
    $ticket = reportar($this->empleado, $this->hardware, $this->paita);
    $ticket->update(['asignado_id' => $this->jefe->id]);

    $this->actingAs($this->jefe)->patch(route('soporte.tickets.update', $ticket), ['estado' => 'resuelto', 'solucion' => 'Cambio de cargador.']);

    $this->actingAs($this->empleado)->get(route('soporte.tickets.show', $ticket))
        ->assertInertia(fn ($page) => $page
            ->where('ticket.sla_detalle.resolucion.estado', 'cumplida')
            ->where('ticket.sla_detalle.respuesta.estado', 'cumplida'));
});

// =========================================================
//  CIERRE POR SILENCIO
// =========================================================

test('a los 3 días recuerda, y a los 7 cierra solo si el recordatorio lleva al menos 3 días', function () {
    $this->travelTo('2026-10-01 09:00:00');
    $ticket = Ticket::factory()->resuelto()->create(['creador_id' => $this->empleado->id, 'resuelto_at' => now()]);

    $this->travelTo('2026-10-04 10:00:00');
    $this->artisan('tickets:cerrar-resueltos')->assertSuccessful();
    expect($ticket->fresh()->recordatorio_cierre_at)->not->toBeNull()
        ->and($ticket->fresh()->estado)->toBe(EstadoTicket::Resuelto);

    $this->travelTo('2026-10-08 10:00:00');
    $this->artisan('tickets:cerrar-resueltos');

    $ticket->refresh();
    expect($ticket->estado)->toBe(EstadoTicket::Cerrado)
        ->and($ticket->cerrado_por_silencio)->toBeTrue()
        ->and($ticket->historial()->where('campo', 'estado')->latest('id')->value('usuario_id'))->toBeNull();
});

test('un ticket viejo sin aviso no se cierra de golpe: primero se le recuerda', function () {
    $this->travelTo('2026-10-01 09:00:00');
    $ticket = Ticket::factory()->resuelto()->create(['resuelto_at' => now()->subDays(30)]);

    $this->artisan('tickets:cerrar-resueltos');

    expect($ticket->fresh()->estado)->toBe(EstadoTicket::Resuelto)
        ->and($ticket->fresh()->recordatorio_cierre_at)->not->toBeNull();
});

test('--simular no cambia nada', function () {
    $ticket = Ticket::factory()->resuelto()->create(['resuelto_at' => now()->subDays(10)]);

    $this->artisan('tickets:cerrar-resueltos', ['--simular' => true])->expectsOutputToContain('[Simulación]');

    expect($ticket->fresh()->recordatorio_cierre_at)->toBeNull();
});

test('quien reportó puede reabrir un ticket cerrado por silencio y se limpian las marcas', function () {
    $ticket = Ticket::factory()->cerrado()->create([
        'creador_id' => $this->empleado->id,
        'cerrado_por_silencio' => true,
        'recordatorio_cierre_at' => now()->subDays(4),
    ]);

    $this->actingAs($this->empleado)->post(route('soporte.tickets.reabrir', $ticket), ['motivo' => 'Volvió a fallar.']);

    $ticket->refresh();
    expect($ticket->estado)->toBe(EstadoTicket::EnProgreso)
        ->and($ticket->cerrado_por_silencio)->toBeFalse()
        ->and($ticket->recordatorio_cierre_at)->toBeNull();
});
