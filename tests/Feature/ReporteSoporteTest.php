<?php

use App\Enums\EstadoTicket;
use App\Enums\GrupoTicket;
use App\Models\Solicitud;
use App\Models\Ticket;
use App\Models\TicketCategoria;
use App\Models\User;
use Database\Seeders\TicketsSeeder;
use PhpOffice\PhpSpreadsheet\IOFactory;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    $this->seed(TicketsSeeder::class);

    $this->jefe = User::factory()->create();
    $this->jefe->givePermissionTo('soporte.reportes.ver');

    $this->tecnico = User::factory()->create(['name' => 'Tomás Técnico']);
    $this->tecnico->givePermissionTo(['soporte.tickets.atender']);

    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $this->travelTo('2026-10-15 12:00:00');
    $this->hardware = TicketCategoria::where('nombre', 'Hardware')->sole();
});

/** Ticket resuelto: creado hace $diasAtras, con plazo de $horasPlazo y resuelto en $horasResolucion. */
function ticketResuelto(User $tecnico, int $diasAtras, int $horasPlazo, int $horasResolucion, array $extra = []): Ticket
{
    $creado = now()->subDays($diasAtras);

    return Ticket::factory()->create([
        'asignado_id' => $tecnico->id,
        'categoria_id' => TicketCategoria::where('nombre', 'Hardware')->value('id'),
        'estado' => EstadoTicket::Resuelto,
        'solucion' => 'Listo.',
        'created_at' => $creado,
        'primera_respuesta_at' => $creado->copy()->addHour(),
        'vence_respuesta_at' => $creado->copy()->addHours(2),
        'vence_resolucion_at' => $creado->copy()->addHours($horasPlazo),
        'resuelto_at' => $creado->copy()->addHours($horasResolucion),
        ...$extra,
    ]);
}

test('solo quien tiene el permiso ve los reportes', function () {
    $this->actingAs(User::factory()->create())->get(route('soporte.reportes.index'))->assertForbidden();
    $this->actingAs($this->jefe)->get(route('soporte.reportes.index'))->assertOk();
});

test('calcula los indicadores del período', function () {
    ticketResuelto($this->tecnico, 5, horasPlazo: 8, horasResolucion: 4);                                   // a tiempo
    ticketResuelto($this->tecnico, 3, horasPlazo: 8, horasResolucion: 12);                                  // fuera de plazo
    ticketResuelto($this->tecnico, 2, horasPlazo: 24, horasResolucion: 10, extra: ['segundos_en_pausa' => 7200]); // 8 h efectivas
    Ticket::factory()->create(['created_at' => now()->subDay()]);                                           // abierto sin asignar
    Ticket::factory()->create(['created_at' => now()->subDays(60)]);                                        // fuera del período (sigue abierto)

    $this->actingAs($this->jefe)->get(route('soporte.reportes.index'))
        ->assertInertia(fn ($page) => $page
            ->component('soporte/reportes/Index')
            ->where('filtros.desde', '2026-09-16')
            ->where('filtros.hasta', '2026-10-15')
            ->where('kpis.creados', 4)
            ->where('kpis.resueltos', 3)
            ->where('kpis.abiertos', 2)
            ->where('kpis.sin_asignar', 2)
            ->where('kpis.cumplimiento_resolucion', 66.7)
            ->where('kpis.cumplimiento_respuesta', 100)
            ->where('kpis.prom_primera_respuesta_min', 60)
            ->where('kpis.prom_resolucion_min', 480)  // (4 + 12 + 8) / 3 = 8 h
            ->where('porCategoria.0.nombre', 'Hardware')
            ->where('porCategoria.0.total', 3)
            ->where('porTecnico.0.nombre', 'Tomás Técnico')
            ->where('porTecnico.0.resueltos', 3)
            ->where('porTecnico.0.cumplimiento', 66.7)
            ->where('serie.agrupacion', 'dia')
            ->has('serie.puntos', 30));
});

test('filtra por tipo de ticket y por fechas; los períodos largos van por semana', function () {
    ticketResuelto($this->tecnico, 5, 8, 4);
    Ticket::factory()->create(['grupo' => GrupoTicket::Apps, 'created_at' => now()->subDays(2)]);

    $this->actingAs($this->jefe)->get(route('soporte.reportes.index', ['grupo' => 'apps']))
        ->assertInertia(fn ($page) => $page->where('kpis.creados', 1)->where('kpis.resueltos', 0)->where('filtros.grupo', 'apps'));

    $this->actingAs($this->jefe)->get(route('soporte.reportes.index', ['desde' => '2026-07-01', 'hasta' => '2026-10-15']))
        ->assertInertia(fn ($page) => $page->where('serie.agrupacion', 'semana'));

    $this->actingAs($this->jefe)->get(route('soporte.reportes.index', ['desde' => '2026-10-10', 'hasta' => '2026-10-01']))
        ->assertSessionHasErrors('hasta');
});

test('cuenta los reabiertos y las solicitudes del período', function () {
    $ticket = ticketResuelto($this->tecnico, 4, 8, 4);
    $ticket->historial()->create(['campo' => 'estado', 'valor_anterior' => 'Resuelto', 'valor_nuevo' => 'En progreso']);

    Solicitud::factory()->aprobada()->create(['created_at' => now()->subDays(3), 'aprobada_gerente_at' => now()->subDays(2)]);
    Solicitud::factory()->create(['created_at' => now()->subDay()]);

    $this->actingAs($this->jefe)->get(route('soporte.reportes.index'))
        ->assertInertia(fn ($page) => $page
            ->where('kpis.reabiertos', 1)
            ->where('solicitudes.creadas', 2)
            ->where('solicitudes.por_aprobar', 1)
            ->where('solicitudes.por_atender', 1)
            ->where('solicitudes.prom_aprobacion_min', 1440));
});

test('exporta el reporte a Excel con sus cuatro hojas', function () {
    ticketResuelto($this->tecnico, 5, 8, 4);

    $respuesta = $this->actingAs($this->jefe)->get(route('soporte.reportes.excel', ['desde' => '2026-10-01', 'hasta' => '2026-10-15']));

    $respuesta->assertOk()->assertDownload('mesa-de-ayuda_2026-10-01_2026-10-15.xlsx');

    $archivo = tempnam(sys_get_temp_dir(), 'rep').'.xlsx';
    file_put_contents($archivo, $respuesta->streamedContent());
    $libro = IOFactory::load($archivo);

    expect($libro->getSheetNames())->toBe(['Resumen', 'Técnicos', 'Tickets', 'Solicitudes'])
        ->and($libro->getSheetByName('Tickets')->getCell('A2')->getValue())->toBe('TK-00001')
        ->and($libro->getSheetByName('Tickets')->getCell('M2')->getValue())->toBe('Sí');

    unlink($archivo);
});
