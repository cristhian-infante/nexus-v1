<?php

use App\Enums\EstadoVacacion;
use App\Models\FirmaUsuario;
use App\Models\User;
use App\Models\Vacacion;
use App\Notifications\VacacionNotificacion;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use PhpOffice\PhpSpreadsheet\IOFactory;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    Storage::fake(Vacacion::DISCO);
    Storage::fake('uploads');
    Notification::fake();

    $this->gestor = User::factory()->create(['name' => 'Jonathan Muñoz']);
    $this->gestor->givePermissionTo(collect(['ver', 'crear', 'editar'])
        ->map(fn ($accion) => Permission::findOrCreate("operaciones.vacaciones.{$accion}")));
    $this->colaborador = User::factory()->create(['name' => 'Cristhian Infante']);
    $this->colaborador->givePermissionTo(Vacacion::PERMISO_COLABORADOR);
    app(PermissionRegistrar::class)->forgetCachedPermissions();
});

/** Excel como el formato del colaborador, con la celda del jefe en B10. */
function formatoExcel(string $nombre = 'Vacaciones.xlsx'): UploadedFile
{
    $libro = new Spreadsheet;
    $libro->getActiveSheet()->setCellValue('A1', 'SOLICITUD DE VACACIONES');
    $libro->getActiveSheet()->setCellValue('B10', 'Jefe inmediato');
    $ruta = tempnam(sys_get_temp_dir(), 'vac').'.xlsx';
    (new Xlsx($libro))->save($ruta);

    return new UploadedFile($ruta, $nombre, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', null, true);
}

function registrarVacaciones(array $datos = []): Vacacion
{
    test()->actingAs(test()->gestor)->post(route('operaciones.vacaciones.store'), [
        'user_id' => test()->colaborador->id,
        'fecha_inicio' => '2026-09-28',
        'fecha_fin' => '2026-10-04',
        'observaciones' => 'Vacaciones de fin de año',
        ...$datos,
    ])->assertSessionHasNoErrors();

    return Vacacion::latest('id')->firstOrFail();
}

test('quien tiene permiso registra las vacaciones y al colaborador le llega el aviso para subir su formato', function () {
    $vacacion = registrarVacaciones();

    expect($vacacion->estado)->toBe(EstadoVacacion::Creado)
        ->and($vacacion->codigo)->toBe('2026-40')
        ->and($vacacion->dias)->toBe(7)
        ->and($vacacion->creado_por)->toBe($this->gestor->id);

    Notification::assertSentTo($this->colaborador, VacacionNotificacion::class, fn ($n) => $n->tipo === 'cargar_formato');
});

test('el código es el año y la semana ISO de la fecha de inicio', function () {
    expect(Vacacion::codigoPara(Carbon::parse('2025-05-19')))->toBe('2025-21')
        ->and(Vacacion::codigoPara(Carbon::parse('2027-01-01')))->toBe('2026-53')
        ->and(Vacacion::diasEntre(Carbon::parse('2026-03-02'), Carbon::parse('2026-03-08')))->toBe(7);
});

test('no se registran vacaciones que se cruzan con otras del mismo colaborador', function () {
    registrarVacaciones();

    $this->actingAs($this->gestor)->post(route('operaciones.vacaciones.store'), [
        'user_id' => $this->colaborador->id,
        'fecha_inicio' => '2026-10-03',
        'fecha_fin' => '2026-10-10',
    ])->assertSessionHasErrors('fecha_inicio');

    $this->actingAs($this->gestor)->post(route('operaciones.vacaciones.store'), [
        'user_id' => $this->colaborador->id,
        'fecha_inicio' => '2026-10-10',
        'fecha_fin' => '2026-10-01',
    ])->assertSessionHasErrors('fecha_fin');
});

test('sin permiso de crear no se registran vacaciones', function () {
    $this->actingAs($this->colaborador)->post(route('operaciones.vacaciones.store'), [
        'user_id' => $this->colaborador->id,
        'fecha_inicio' => '2026-10-10',
        'fecha_fin' => '2026-10-12',
    ])->assertForbidden();
});

test('el colaborador sube su formato y queda por revisar; quien registró recibe el aviso', function () {
    $vacacion = registrarVacaciones();

    $this->actingAs($this->colaborador)
        ->post(route('operaciones.vacaciones.formato.subir', $vacacion), ['formato' => formatoExcel()])
        ->assertSessionHasNoErrors();

    $vacacion->refresh();
    expect($vacacion->estado)->toBe(EstadoVacacion::PorRevisar)
        ->and($vacacion->formato_nombre)->toBe('Vacaciones.xlsx');
    Storage::disk(Vacacion::DISCO)->assertExists($vacacion->formato_ruta);
    Notification::assertSentTo($this->gestor, VacacionNotificacion::class, fn ($n) => $n->tipo === 'formato_subido');
});

test('solo se acepta un Excel y otro colaborador no puede subir ni ver el formato ajeno', function () {
    $vacacion = registrarVacaciones();
    $otro = User::factory()->create();

    $this->actingAs($this->colaborador)
        ->post(route('operaciones.vacaciones.formato.subir', $vacacion), ['formato' => UploadedFile::fake()->create('formato.pdf', 10, 'application/pdf')])
        ->assertSessionHasErrors('formato');

    $this->actingAs($otro)->post(route('operaciones.vacaciones.formato.subir', $vacacion), ['formato' => formatoExcel()])->assertForbidden();
    $this->actingAs($otro)->get(route('operaciones.vacaciones.show', $vacacion))->assertForbidden();
    $this->actingAs($otro)->get(route('operaciones.vacaciones.formato.descargar', $vacacion))->assertForbidden();
});

test('quien revisa puede devolver el formato con una observación y el colaborador lo vuelve a subir', function () {
    $vacacion = registrarVacaciones();
    $this->actingAs($this->colaborador)->post(route('operaciones.vacaciones.formato.subir', $vacacion), ['formato' => formatoExcel()]);

    $this->actingAs($this->gestor)
        ->post(route('operaciones.vacaciones.observar', $vacacion), ['motivo' => 'Falta tu firma'])
        ->assertSessionHasNoErrors();

    expect($vacacion->refresh()->estado)->toBe(EstadoVacacion::Creado)
        ->and($vacacion->motivo)->toBe('Falta tu firma');
    Notification::assertSentTo($this->colaborador, VacacionNotificacion::class, fn ($n) => $n->tipo === 'observada');

    $this->actingAs($this->colaborador)->post(route('operaciones.vacaciones.formato.subir', $vacacion), ['formato' => formatoExcel()]);
    expect($vacacion->refresh()->estado)->toBe(EstadoVacacion::PorRevisar)
        ->and($vacacion->motivo)->toBeNull();
});

test('al aprobar sin subir archivo se pega la firma registrada encima de la celda del jefe', function () {
    $this->travelTo(Carbon::parse('2026-09-01'));
    Storage::disk('uploads')->put('firmas_usuarios/jonathan.png', base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=='));
    FirmaUsuario::create(['user_id' => $this->gestor->id, 'ruta_imagen' => 'firmas_usuarios/jonathan.png', 'nombre_mostrar' => 'Jonathan Muñoz', 'activo' => true]);

    $vacacion = registrarVacaciones();
    $this->actingAs($this->colaborador)->post(route('operaciones.vacaciones.formato.subir', $vacacion), ['formato' => formatoExcel()]);

    $this->actingAs($this->gestor)->post(route('operaciones.vacaciones.aprobar', $vacacion))->assertSessionHasNoErrors();

    $vacacion->refresh();
    expect($vacacion->estado)->toBe(EstadoVacacion::Pendiente)
        ->and($vacacion->firmado_por)->toBe($this->gestor->id);

    $firmado = IOFactory::load(Storage::disk(Vacacion::DISCO)->path($vacacion->formato_firmado_ruta));
    $dibujos = $firmado->getActiveSheet()->getDrawingCollection();
    expect($dibujos)->toHaveCount(1)
        ->and($dibujos[0]->getCoordinates())->toBe('B7');
    Notification::assertSentTo($this->colaborador, VacacionNotificacion::class, fn ($n) => $n->tipo === 'aprobada');
});

test('sin firma registrada pide subir el formato firmado, y con el archivo firmado se aprueba', function () {
    $this->travelTo(Carbon::parse('2026-09-01'));
    $vacacion = registrarVacaciones();
    $this->actingAs($this->colaborador)->post(route('operaciones.vacaciones.formato.subir', $vacacion), ['formato' => formatoExcel()]);

    $this->actingAs($this->gestor)->post(route('operaciones.vacaciones.aprobar', $vacacion))->assertSessionHasErrors('firma');
    expect($vacacion->refresh()->estado)->toBe(EstadoVacacion::PorRevisar);

    $this->actingAs($this->gestor)
        ->post(route('operaciones.vacaciones.aprobar', $vacacion), ['firmado' => formatoExcel('Firmado.xlsx')])
        ->assertSessionHasNoErrors();

    expect($vacacion->refresh()->estado)->toBe(EstadoVacacion::Pendiente);
    Storage::disk(Vacacion::DISCO)->assertExists($vacacion->formato_firmado_ruta);

    $this->actingAs($this->colaborador)
        ->get(route('operaciones.vacaciones.formato.descargar', $vacacion))
        ->assertOk()
        ->assertDownload('Vacaciones 2026-40 (firmado).xlsx');
});

test('las aprobadas pasan solas a gozando el día que empiezan y a gozado al terminar', function () {
    $pendiente = Vacacion::factory()->entre(0, 6)->enEstado(EstadoVacacion::Pendiente)->create();
    $gozando = Vacacion::factory()->entre(-10, -1)->enEstado(EstadoVacacion::Gozando)->create();
    $futura = Vacacion::factory()->entre(5, 9)->enEstado(EstadoVacacion::Pendiente)->create();
    $sinFormato = Vacacion::factory()->entre(-3, 3)->create();

    $this->artisan('vacaciones:actualizar-estados')->assertSuccessful();

    expect($pendiente->refresh()->estado)->toBe(EstadoVacacion::Gozando)
        ->and($gozando->refresh()->estado)->toBe(EstadoVacacion::Gozado)
        ->and($futura->refresh()->estado)->toBe(EstadoVacacion::Pendiente)
        ->and($sinFormato->refresh()->estado)->toBe(EstadoVacacion::Creado);
});

test('si se aprueba cuando ya empezaron, pasa directo a gozando', function () {
    $vacacion = Vacacion::factory()->entre(-2, 4)->create(['user_id' => $this->colaborador->id, 'creado_por' => $this->gestor->id]);
    $this->actingAs($this->colaborador)->post(route('operaciones.vacaciones.formato.subir', $vacacion), ['formato' => formatoExcel()]);

    $this->actingAs($this->gestor)->post(route('operaciones.vacaciones.aprobar', $vacacion), ['firmado' => formatoExcel()]);

    expect($vacacion->refresh()->estado)->toBe(EstadoVacacion::Gozando);
});

test('se anulan antes de empezar, se liquidan las gozadas y se marcan negras las pendientes', function () {
    $porAnular = Vacacion::factory()->entre(10, 12)->create(['user_id' => $this->colaborador->id]);
    $gozada = Vacacion::factory()->entre(-10, -5)->enEstado(EstadoVacacion::Gozado)->create();
    $pendiente = Vacacion::factory()->entre(20, 22)->enEstado(EstadoVacacion::Pendiente)->create();

    $this->actingAs($this->gestor)->post(route('operaciones.vacaciones.anular', $porAnular), ['motivo' => 'Desistió'])->assertSessionHasNoErrors();
    $this->actingAs($this->gestor)->post(route('operaciones.vacaciones.liquidar', $gozada))->assertSessionHasNoErrors();
    $this->actingAs($this->gestor)->post(route('operaciones.vacaciones.negras', $pendiente))->assertSessionHasNoErrors();
    $this->actingAs($this->gestor)->post(route('operaciones.vacaciones.anular', $gozada), ['motivo' => 'x'])->assertSessionHasErrors('estado');

    expect($porAnular->refresh()->estado)->toBe(EstadoVacacion::Anulado)
        ->and($gozada->refresh()->estado)->toBe(EstadoVacacion::Liquidado)
        ->and($pendiente->refresh()->estado)->toBe(EstadoVacacion::Negras);
    Notification::assertSentTo($this->colaborador, VacacionNotificacion::class, fn ($n) => $n->tipo === 'anulada');
});

test('el listado es para quien gestiona vacaciones; el colaborador va a las suyas', function () {
    $vacacion = registrarVacaciones();
    Vacacion::factory()->entre(40, 45)->create();

    $this->actingAs($this->gestor)
        ->get(route('operaciones.vacaciones.index', ['search' => 'infante']))
        ->assertInertia(fn (Assert $page) => $page
            ->component('operaciones/vacaciones/Index')
            ->has('vacaciones.data', 1)
            ->where('vacaciones.data.0.codigo', '2026-40')
            ->has('colaboradores'));

    $this->actingAs($this->colaborador)
        ->get(route('operaciones.vacaciones.index'))
        ->assertRedirect(route('operaciones.vacaciones.mias'));

    $this->actingAs($this->colaborador)
        ->get(route('operaciones.vacaciones.mias'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('operaciones/vacaciones/Mias')
            ->has('vacaciones', 1));

    $this->actingAs($this->colaborador)
        ->get(route('operaciones.vacaciones.show', $vacacion))
        ->assertInertia(fn (Assert $page) => $page
            ->component('operaciones/vacaciones/Show')
            ->where('acciones.subir_formato', true)
            ->where('acciones.revisar', false));
});

test('solo se registran vacaciones del personal de TI y la lista solo los muestra a ellos', function () {
    $deOtraArea = User::factory()->create(['name' => 'Ana de Contabilidad']);

    $this->actingAs($this->gestor)->post(route('operaciones.vacaciones.store'), [
        'user_id' => $deOtraArea->id,
        'fecha_inicio' => '2026-10-10',
        'fecha_fin' => '2026-10-12',
    ])->assertSessionHasErrors(['user_id' => 'Solo se registran vacaciones del personal de TI.']);

    $this->actingAs($this->gestor)
        ->get(route('operaciones.vacaciones.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->has('colaboradores', 1)
            ->where('colaboradores.0.id', $this->colaborador->id));
});
