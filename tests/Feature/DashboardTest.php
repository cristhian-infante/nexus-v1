<?php

use App\Enums\EstadoTicket;
use App\Models\Equipo;
use App\Models\Licencia;
use App\Models\Software;
use App\Models\Solicitud;
use App\Models\Ticket;
use App\Models\User;
use Database\Seeders\TicketsSeeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

test('guests are redirected to the login page', function () {
    $response = $this->get(route('dashboard'));
    $response->assertRedirect(route('login'));
});

test('authenticated users can visit the dashboard', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $response = $this->get(route('dashboard'));
    $response->assertOk();
});
test('el panel muestra a cada persona sus tickets, sus solicitudes y lo que le toca aprobar', function () {
    $this->seed(TicketsSeeder::class);
    $user = User::factory()->create();
    $user->givePermissionTo(['soporte.tickets.crear', 'soporte.solicitudes.crear']);
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    Ticket::factory()->create(['creador_id' => $user->id, 'estado' => EstadoTicket::EsperandoUsuario]);
    Ticket::factory()->resuelto()->create(['creador_id' => $user->id]);
    Ticket::factory()->create(); // de otra persona
    Solicitud::factory()->create(['solicitante_id' => $user->id]);
    Solicitud::factory()->create(['gerente_id' => $user->id]);

    $this->actingAs($user)->get(route('dashboard'))
        ->assertInertia(fn ($page) => $page
            ->where('panel.acciones.crear_ticket', true)
            ->where('panel.mios.tickets_activos', 1)
            ->where('panel.mios.tickets_esperando_respuesta', 1)
            ->where('panel.mios.tickets_por_confirmar', 1)
            ->where('panel.mios.solicitudes_en_curso', 1)
            ->where('panel.mios.solicitudes_por_aprobar', 1)
            ->has('panel.mios.tickets', 1)
            ->where('panel.soporte', null)
            ->where('panel.licencias', null));
});

test('quien atiende ve la mesa de ayuda y quien gestiona licencias ve sus vencimientos', function () {
    $this->seed(TicketsSeeder::class);
    Permission::create(['name' => 'inventario.licencias.ver', 'guard_name' => 'web']);
    $tecnico = User::factory()->create();
    $tecnico->givePermissionTo([...TicketsSeeder::PERMISOS, 'inventario.licencias.ver']);
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    Ticket::factory()->create();
    Ticket::factory()->asignadoA($tecnico)->create(['vence_resolucion_at' => now()->subHour()]);
    Solicitud::factory()->aprobada()->create();
    $software = Software::create(['tipo' => 'aplicacion', 'nombre' => 'Sophos', 'version' => '', 'estado' => true]);
    Licencia::create(['software_id' => $software->id, 'tipo_licencia' => 'suscripcion', 'cantidad_puestos' => 1, 'estado' => true, 'fecha_vencimiento' => now()->addDays(10)]);

    $this->actingAs($tecnico)->get(route('dashboard'))
        ->assertInertia(fn ($page) => $page
            ->where('panel.soporte.abiertos', 2)
            ->where('panel.soporte.sin_asignar', 1)
            ->where('panel.soporte.vencidos', 1)
            ->where('panel.soporte.mis_asignados', 1)
            ->has('panel.soporte.cola', 1)
            ->where('panel.solicitudesTi.por_atender', 1)
            ->where('panel.licencias.por_vencer', 1)
            ->where('panel.licencias.proximas.0.software', 'Sophos'));
});

test('al elegir una tarjeta del inventario, TI ve la tabla de equipos de ese estado', function () {
    // El nombre del rol no importa: cuenta el permiso (renombrar el rol no le quita el inventario global)
    Role::create(['name' => 'Soporte TI renombrado', 'guard_name' => 'web'])
        ->givePermissionTo('dashboard.ver-inventario-global');
    $ti = User::factory()->create();
    $ti->assignRole('Soporte TI renombrado');
    Equipo::create(['etiqueta' => 'OSF-LAP-0002', 'estado' => 'ASIGNADO']);
    Equipo::create(['etiqueta' => 'OSF-LAP-0001', 'estado' => 'ASIGNADO']);
    Equipo::create(['etiqueta' => 'OSF-LAP-0003', 'estado' => 'DISPONIBLE']);

    $this->actingAs($ti)->get(route('dashboard', ['estado' => 'ASIGNADO']))
        ->assertInertia(fn ($page) => $page
            ->where('detalleEstado.estado', 'ASIGNADO')
            ->where('detalleEstado.equipos.total', 2)
            ->where('detalleEstado.equipos.data.0.etiqueta', 'OSF-LAP-0001'));

    $this->actingAs($ti)->get(route('dashboard', ['estado' => 'ROBADO']))
        ->assertInertia(fn ($page) => $page->where('detalleEstado', null));
});

test('quien no ve el inventario global no recibe la tabla de equipos por estado', function () {
    Equipo::create(['etiqueta' => 'OSF-LAP-0004', 'estado' => 'ASIGNADO']);

    $this->actingAs(User::factory()->create())->get(route('dashboard', ['estado' => 'ASIGNADO']))
        ->assertInertia(fn ($page) => $page->where('detalleEstado', null));
});
