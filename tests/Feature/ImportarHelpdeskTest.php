<?php

use App\Enums\EstadoSolicitud;
use App\Enums\EstadoTicket;
use App\Models\Area;
use App\Models\Empresa;
use App\Models\Solicitud;
use App\Models\Ticket;
use App\Models\TicketAdjunto;
use App\Models\TicketCategoria;
use App\Models\User;
use Database\Seeders\TicketsSeeder;
use Illuminate\Database\Query\Builder;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

/**
 * Base del helpdesk simulada en memoria, con las tablas y columnas de Django que usa el importador.
 */
function crearHelpdeskFalso(): void
{
    config(['database.connections.helpdesk' => ['driver' => 'sqlite', 'database' => ':memory:', 'prefix' => '', 'foreign_key_constraints' => false]]);
    DB::purge('helpdesk');
    $schema = DB::connection('helpdesk')->getSchemaBuilder();

    $schema->create('accounts_user', function (Blueprint $t) {
        $t->id();
        $t->string('email');
        $t->string('name');
        $t->string('department')->default('');
        $t->boolean('is_active')->default(true);
    });
    $schema->create('tickets_category', function (Blueprint $t) {
        $t->id();
        $t->string('name');
        $t->string('description')->default('');
        $t->string('grupo')->default('soporte');
        $t->string('pregunta')->default('');
        $t->string('default_priority')->default('media');
        $t->integer('orden')->default(50);
    });
    $schema->create('tickets_aplicacion', function (Blueprint $t) {
        $t->id();
        $t->string('name');
        $t->string('descripcion')->default('');
        $t->string('plataforma')->default('web');
        $t->unsignedBigInteger('responsable_id')->nullable();
        $t->boolean('activo')->default(true);
        $t->integer('orden')->default(0);
    });
    $schema->create('solicitudes_modulosiga', function (Blueprint $t) {
        $t->id();
        $t->string('name');
        $t->boolean('activo')->default(true);
    });
    $schema->create('solicitudes_empresa', function (Blueprint $t) {
        $t->id();
        $t->string('name');
    });
    $schema->create('solicitudes_aprobadorarea', function (Blueprint $t) {
        $t->id();
        $t->string('area');
        $t->unsignedBigInteger('gerente_id')->nullable();
    });
    $schema->create('tickets_ticket', function (Blueprint $t) {
        $t->id();
        $t->string('title');
        $t->text('description');
        $t->string('status');
        $t->string('priority');
        $t->string('sede')->default('');
        $t->unsignedBigInteger('category_id');
        $t->unsignedBigInteger('modulo_siga_id')->nullable();
        $t->string('actualizacion_siga')->default('');
        $t->unsignedBigInteger('aplicacion_id')->nullable();
        $t->unsignedBigInteger('creator_id');
        $t->unsignedBigInteger('assigned_id')->nullable();
        $t->text('solution')->default('');
        $t->integer('numero')->nullable();
        $t->string('numero_grupo')->default('');
        $t->timestamp('created_at');
        $t->timestamp('updated_at');
        $t->timestamp('resolved_at')->nullable();
        $t->timestamp('recordatorio_cierre_at')->nullable();
        $t->boolean('cerrado_por_silencio')->default(false);
    });
    $schema->create('tickets_comment', function (Blueprint $t) {
        $t->id();
        $t->unsignedBigInteger('ticket_id');
        $t->unsignedBigInteger('author_id');
        $t->text('body');
        $t->boolean('is_internal')->default(false);
        $t->timestamp('created_at');
    });
    $schema->create('tickets_attachment', function (Blueprint $t) {
        $t->id();
        $t->unsignedBigInteger('ticket_id');
        $t->unsignedBigInteger('comment_id')->nullable();
        $t->unsignedBigInteger('uploaded_by_id');
        $t->string('file');
        $t->string('file_name');
        $t->integer('file_size');
        $t->timestamp('uploaded_at');
    });
    $schema->create('tickets_tickethistory', function (Blueprint $t) {
        $t->id();
        $t->unsignedBigInteger('ticket_id');
        $t->unsignedBigInteger('changed_by_id')->nullable();
        $t->string('field_changed');
        $t->string('old_value')->default('');
        $t->string('new_value')->default('');
        $t->timestamp('changed_at');
    });
    $schema->create('solicitudes_solicitud', function (Blueprint $t) {
        $t->id();
        $t->unsignedBigInteger('solicitante_id');
        $t->string('para_quien')->default('para_mi');
        $t->string('persona_nombre')->default('');
        $t->date('fecha_ingreso')->nullable();
        $t->string('documento')->default('');
        $t->string('cargo')->default('');
        $t->unsignedBigInteger('empresa_id')->nullable();
        $t->string('area')->default('');
        $t->string('sede')->default('');
        $t->string('supervisor')->default('');
        $t->string('contacto')->default('');
        $t->unsignedBigInteger('gerente_id')->nullable();
        $t->unsignedBigInteger('atendido_por_id')->nullable();
        $t->string('canal_notificacion')->default('teams');
        $t->string('estado');
        $t->text('motivo_rechazo')->default('');
        $t->boolean('autoaprobada')->default(false);
        $t->timestamp('created_at');
        $t->timestamp('updated_at');
    });
    $schema->create('solicitudes_solicitudemail', function (Blueprint $t) {
        $t->id();
        $t->unsignedBigInteger('solicitud_id');
        $t->string('tipo');
        $t->text('licencias');
        $t->text('detalle')->default('');
    });
    $schema->create('solicitudes_solicitudsiga', function (Blueprint $t) {
        $t->id();
        $t->unsignedBigInteger('solicitud_id');
        $t->text('detalle')->default('');
    });
    $schema->create('solicitudes_solicitudsiga_empresas', function (Blueprint $t) {
        $t->id();
        $t->unsignedBigInteger('solicitudsiga_id');
        $t->unsignedBigInteger('empresa_id');
    });
    $schema->create('solicitudes_solicitudsigaacceso', function (Blueprint $t) {
        $t->id();
        $t->unsignedBigInteger('bloque_id');
        $t->unsignedBigInteger('modulo_id');
        $t->string('permiso');
    });
    foreach (['solicitudes_solicitudsap', 'solicitudes_solicitudia', 'solicitudes_solicitudequipo'] as $tabla) {
        $schema->create($tabla, function (Blueprint $t) use ($tabla) {
            $t->id();
            $t->unsignedBigInteger('solicitud_id');
            $t->text('detalle')->default('');
            if ($tabla === 'solicitudes_solicitudsap') {
                $t->string('modo')->default('lectura');
            }
            if ($tabla === 'solicitudes_solicitudia') {
                foreach (['claude', 'chatgpt', 'gemini', 'copilot'] as $h) {
                    $t->boolean($h)->default(false);
                }
            }
            if ($tabla === 'solicitudes_solicitudequipo') {
                foreach (['laptop', 'impresora', 'pc', 'tablet', 'otros'] as $e) {
                    $t->boolean($e)->default(false);
                }
                $t->string('telefonia')->default('ninguna');
            }
        });
    }
    $schema->create('solicitudes_solicitudsap_sociedades', function (Blueprint $t) {
        $t->id();
        $t->unsignedBigInteger('solicitudsap_id');
        $t->unsignedBigInteger('empresa_id');
    });
}

function hd(string $tabla): Builder
{
    return DB::connection('helpdesk')->table($tabla);
}

beforeEach(function () {
    Storage::fake(TicketAdjunto::DISCO);
    $this->seed(TicketsSeeder::class);
    crearHelpdeskFalso();

    // Ana ya existe en Nexus (con otras mayúsculas): se vincula, no se duplica
    $this->ana = User::factory()->create(['email' => 'Ana.Paz@osf.pe', 'name' => 'Ana Paz']);
    Empresa::create(['ruc' => '20100000001', 'razon_social' => 'OCEANO SEAFOOD S.A.', 'abreviatura' => 'OSF']);

    hd('accounts_user')->insert([
        ['id' => 1, 'email' => 'ana.paz@osf.pe', 'name' => 'Ana Paz', 'department' => 'Contabilidad'],
        ['id' => 2, 'email' => 'luis.velasquez@osf.pe', 'name' => 'Luis Velásquez', 'department' => 'TI'],
        ['id' => 3, 'email' => 'gina.gerente@osf.pe', 'name' => 'Gina Gerente', 'department' => 'Contabilidad'],
    ]);
    hd('tickets_category')->insert([
        ['id' => 10, 'name' => 'Hardware', 'grupo' => 'soporte', 'pregunta' => ''],
        ['id' => 11, 'name' => 'SIGA', 'grupo' => 'apps', 'pregunta' => 'modulo_siga'],
        ['id' => 12, 'name' => 'Impresoras', 'grupo' => 'soporte', 'pregunta' => ''],
    ]);
    hd('solicitudes_modulosiga')->insert(['id' => 20, 'name' => 'Tesorería & Pagos']);
    hd('solicitudes_empresa')->insert([['id' => 30, 'name' => 'OCEANO SEAFOOD S.A.'], ['id' => 31, 'name' => 'Empresa Fantasma']]);
    hd('solicitudes_aprobadorarea')->insert(['area' => 'Contabilidad', 'gerente_id' => 3]);

    hd('tickets_ticket')->insert([
        [
            'id' => 100, 'title' => 'La laptop no enciende', 'description' => 'No prende.', 'status' => 'resuelto', 'priority' => 'alta',
            'category_id' => 10, 'modulo_siga_id' => null, 'creator_id' => 1, 'assigned_id' => 2, 'solution' => 'Cambio de cargador.', 'numero' => 7, 'numero_grupo' => 'soporte',
            'created_at' => '2026-08-01 09:00:00', 'updated_at' => '2026-08-01 15:00:00', 'resolved_at' => '2026-08-01 15:00:00',
        ],
        [
            'id' => 101, 'title' => 'Error en tesorería', 'description' => 'Falla al pagar.', 'status' => 'en_progreso', 'priority' => 'media',
            'category_id' => 11, 'modulo_siga_id' => 20, 'creator_id' => 1, 'assigned_id' => null, 'solution' => '', 'numero' => 3, 'numero_grupo' => 'apps',
            'created_at' => '2026-08-02 10:00:00', 'updated_at' => '2026-08-02 10:00:00', 'resolved_at' => null,
        ],
    ]);
    hd('tickets_comment')->insert([
        ['id' => 200, 'ticket_id' => 100, 'author_id' => 1, 'body' => 'Es urgente', 'is_internal' => false, 'created_at' => '2026-08-01 09:10:00'],
        ['id' => 201, 'ticket_id' => 100, 'author_id' => 2, 'body' => 'Revisar garantía', 'is_internal' => true, 'created_at' => '2026-08-01 09:20:00'],
        ['id' => 202, 'ticket_id' => 100, 'author_id' => 2, 'body' => 'Voy en camino', 'is_internal' => false, 'created_at' => '2026-08-01 09:30:00'],
    ]);
    hd('tickets_attachment')->insert([
        'id' => 300, 'ticket_id' => 100, 'comment_id' => 202, 'uploaded_by_id' => 2, 'file' => 'tickets/2026/08/foto.png', 'file_name' => 'foto.png', 'file_size' => 4, 'uploaded_at' => '2026-08-01 09:30:00',
    ]);
    hd('tickets_tickethistory')->insert([
        'ticket_id' => 100, 'changed_by_id' => 2, 'field_changed' => 'status', 'old_value' => 'en_progreso', 'new_value' => 'resuelto', 'changed_at' => '2026-08-01 15:00:00',
    ]);

    hd('solicitudes_solicitud')->insert([
        ['id' => 12, 'solicitante_id' => 1, 'empresa_id' => 30, 'area' => 'Contabilidad', 'gerente_id' => 3, 'atendido_por_id' => 2, 'estado' => 'completada', 'created_at' => '2026-08-05 08:00:00', 'updated_at' => '2026-08-07 08:00:00'],
        ['id' => 13, 'solicitante_id' => 1, 'empresa_id' => null, 'area' => '', 'gerente_id' => null, 'atendido_por_id' => null, 'estado' => 'borrador', 'created_at' => '2026-08-06 08:00:00', 'updated_at' => '2026-08-06 08:00:00'],
        ['id' => 14, 'solicitante_id' => 1, 'empresa_id' => 31, 'area' => 'Logística', 'gerente_id' => 3, 'atendido_por_id' => null, 'estado' => 'pend_administracion', 'created_at' => '2026-08-08 08:00:00', 'updated_at' => '2026-08-08 08:00:00'],
    ]);
    hd('solicitudes_solicitudemail')->insert(['solicitud_id' => 12, 'tipo' => 'personal', 'licencias' => '["power_bi"]']);
    hd('solicitudes_solicitudsiga')->insert(['id' => 40, 'solicitud_id' => 12]);
    hd('solicitudes_solicitudsiga_empresas')->insert(['solicitudsiga_id' => 40, 'empresa_id' => 30]);
    hd('solicitudes_solicitudsigaacceso')->insert(['bloque_id' => 40, 'modulo_id' => 20, 'permiso' => 'lectura']);
    hd('solicitudes_solicitudequipo')->insert(['solicitud_id' => 12, 'laptop' => true, 'telefonia' => 'solo_linea']);

    // Carpeta media del helpdesk con el adjunto
    $this->media = sys_get_temp_dir().'/helpdesk_media_'.uniqid();
    mkdir($this->media.'/tickets/2026/08', 0777, true);
    file_put_contents($this->media.'/tickets/2026/08/foto.png', 'png!');
});

afterEach(function () {
    @unlink($this->media.'/tickets/2026/08/foto.png');
});

test('importa los tickets conservando números, personas, conversación, adjuntos e historial', function () {
    $this->artisan('helpdesk:importar', ['--media' => $this->media])->assertSuccessful();

    $tk = Ticket::where('helpdesk_id', 100)->sole();
    expect($tk->codigo)->toBe('TK-00007')
        ->and($tk->estado)->toBe(EstadoTicket::Resuelto)
        ->and($tk->creador_id)->toBe($this->ana->id)
        ->and($tk->asignado->email)->toBe('luis.velasquez@osf.pe')
        ->and($tk->asignado->password)->toBeNull()
        ->and($tk->created_at->format('Y-m-d H:i'))->toBe('2026-08-01 09:00')
        // Primera respuesta: el primer mensaje público del técnico (no la nota interna)
        ->and($tk->primera_respuesta_at->format('H:i'))->toBe('09:30')
        // Plazos recalculados: alta = 8 h de resolución desde el registro
        ->and($tk->vence_resolucion_at->format('Y-m-d H:i'))->toBe('2026-08-01 17:00')
        ->and($tk->comentarios()->count())->toBe(3)
        ->and($tk->comentarios()->where('es_interno', true)->count())->toBe(1);

    $adjunto = $tk->adjuntos()->sole();
    expect($adjunto->comentario->cuerpo)->toBe('Voy en camino')
        ->and($adjunto->mime)->toBe('image/png');
    Storage::disk(TicketAdjunto::DISCO)->assertExists($adjunto->ruta);

    $cambio = $tk->historial()->where('campo', 'estado')->sole();
    expect($cambio->valor_anterior)->toBe('En progreso')->and($cambio->valor_nuevo)->toBe('Resuelto');

    $sa = Ticket::where('helpdesk_id', 101)->sole();
    expect($sa->codigo)->toBe('SA-00003')->and($sa->moduloSiga->nombre)->toBe('Tesorería & Pagos');

    // Solo se creó lo que faltaba
    expect(User::where('email', 'ana.paz@osf.pe')->orWhere('email', 'Ana.Paz@osf.pe')->count())->toBe(1)
        ->and(TicketCategoria::where('nombre', 'Impresoras')->exists())->toBeTrue()
        ->and(TicketCategoria::where('nombre', 'Hardware')->count())->toBe(1);
});

test('importa las solicitudes con su número RQ y sus bloques; omite los borradores', function () {
    $this->artisan('helpdesk:importar', ['--solo' => 'solicitudes'])
        ->expectsOutputToContain('Empresa del helpdesk sin par en Nexus: Empresa Fantasma')
        ->assertSuccessful();

    $rq = Solicitud::where('helpdesk_id', 12)->sole();
    expect($rq->codigo)->toBe('RQ-00012')
        ->and($rq->estado)->toBe(EstadoSolicitud::Completada)
        ->and($rq->empresa->abreviatura)->toBe('OSF')
        ->and($rq->area->nombre)->toBe('Contabilidad')
        ->and($rq->area->gerente->email)->toBe('gina.gerente@osf.pe')
        ->and($rq->completada_at)->not->toBeNull()
        ->and($rq->correo->licencias)->toBe(['power_bi'])
        ->and($rq->siga->accesos->sole()->modulo->nombre)->toBe('Tesorería & Pagos')
        ->and($rq->equipo->elegidos())->toBe(['Laptop', 'Solo línea móvil']);

    expect(Solicitud::where('helpdesk_id', 13)->exists())->toBeFalse()
        ->and(Solicitud::where('helpdesk_id', 14)->sole()->estado)->toBe(EstadoSolicitud::PendGerencia)
        ->and(Area::where('nombre', 'Logística')->sole()->gerente_id)->toBeNull();
});

test('se puede correr varias veces sin duplicar', function () {
    $this->artisan('helpdesk:importar', ['--media' => $this->media]);
    $this->artisan('helpdesk:importar', ['--media' => $this->media])->assertSuccessful();

    expect(Ticket::count())->toBe(2)
        ->and(Solicitud::count())->toBe(2)
        ->and(Ticket::where('helpdesk_id', 100)->sole()->comentarios()->count())->toBe(3);
});

test('--simular no guarda nada ni copia archivos', function () {
    $this->artisan('helpdesk:importar', ['--simular' => true, '--media' => $this->media])
        ->expectsOutputToContain('[Simulación]')
        ->assertSuccessful();

    expect(Ticket::count())->toBe(0)->and(Solicitud::count())->toBe(0);
    expect(Storage::disk(TicketAdjunto::DISCO)->allFiles())->toBe([]);
});

test('si Nexus ya usó esos números se detiene, y con --desplazar-existentes los renumera', function () {
    $propio = Ticket::factory()->create(['numero' => 7]);

    $this->artisan('helpdesk:importar', ['--solo' => 'tickets'])
        ->expectsOutputToContain('Nexus ya tiene tickets con números del helpdesk (TK-00007)')
        ->assertFailed();
    expect(Ticket::count())->toBe(1);

    $this->artisan('helpdesk:importar', ['--solo' => 'tickets', '--desplazar-existentes' => true])->assertSuccessful();

    expect($propio->fresh()->codigo)->toBe('TK-00008')
        ->and($propio->historial()->where('campo', 'numero')->sole()->valor_anterior)->toBe('TK-00007')
        ->and(Ticket::where('helpdesk_id', 100)->sole()->codigo)->toBe('TK-00007');
});
