<?php

namespace App\Services\Migracion;

use App\Enums\EstadoSolicitud;
use App\Enums\EstadoTicket;
use App\Enums\GrupoTicket;
use App\Enums\PrioridadTicket;
use App\Models\AplicacionInterna;
use App\Models\Area;
use App\Models\Empresa;
use App\Models\ModuloSiga;
use App\Models\Sede;
use App\Models\Solicitud;
use App\Models\Ticket;
use App\Models\TicketAdjunto;
use App\Models\TicketCategoria;
use App\Models\User;
use App\Services\Tickets\SlaService;
use Illuminate\Database\Connection;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Spatie\Permission\Models\Role;

/**
 * Trae los datos del helpdesk anterior (Django) a Nexus, conservando los números TK-, SA- y RQ-.
 *
 * - Lee de la conexión `helpdesk` (solo SELECT); nunca escribe en el helpdesk.
 * - Idempotente: cada ticket y solicitud guarda su `helpdesk_id`; lo ya importado se salta.
 * - No dispara notificaciones ni avisos en tiempo real (se escribe directo con los modelos).
 * - Lo que falta en Nexus se crea: usuarios (por correo), categorías, módulos SIGA, aplicaciones y
 *   áreas. Las empresas y sedes se emparejan por nombre; si no coinciden, quedan vacías y se avisa.
 *
 * Tablas de origen: las de Django por defecto (accounts_user, tickets_ticket, solicitudes_solicitud…).
 */
class ImportadorHelpdesk
{
    private Connection $hd;

    /** @var array<int, int> id de usuario del helpdesk => id en Nexus */
    private array $usuarios = [];

    /** @var array<int, int> */
    private array $categorias = [];

    /** @var array<int, int> */
    private array $modulos = [];

    /** @var array<int, int> */
    private array $aplicaciones = [];

    /** @var array<int, int|null> empresa del helpdesk => empresa de Nexus */
    private array $empresas = [];

    /** @var array<string, int|null> */
    private array $sedes = [];

    /** @var array<string, int> */
    private array $conteo = [];

    /** @var list<string> */
    private array $avisos = [];

    private ?string $carpetaMedia = null;

    private bool $desplazarExistentes = false;

    private bool $simular = false;

    public function __construct(
        protected SlaService $sla,
    ) {}

    /**
     * @return array{conteo: array<string, int>, avisos: list<string>}
     */
    public function importar(bool $simular = false, ?string $carpetaMedia = null, bool $desplazarExistentes = false, ?string $solo = null): array
    {
        $this->hd = DB::connection('helpdesk');
        $this->carpetaMedia = $carpetaMedia ? rtrim($carpetaMedia, '/\\') : null;
        $this->desplazarExistentes = $desplazarExistentes;
        $this->simular = $simular;
        $this->conteo = [];
        $this->avisos = [];

        DB::beginTransaction();
        try {
            $this->cargarUsuarios();
            $this->cargarCatalogos();

            if ($solo !== 'solicitudes') {
                $this->verificarNumeracionTickets();
                $this->importarTickets();
            }
            if ($solo !== 'tickets') {
                $this->verificarNumeracionSolicitudes();
                $this->importarSolicitudes();
            }

            $simular ? DB::rollBack() : DB::commit();
        } catch (\Throwable $e) {
            DB::rollBack();
            throw $e;
        }

        return ['conteo' => $this->conteo, 'avisos' => array_values(array_unique($this->avisos))];
    }

    // =========================================================
    //  USUARIOS Y CATÁLOGOS
    // =========================================================

    private function cargarUsuarios(): void
    {
        $existentes = User::withTrashed()->get(['id', 'email'])->keyBy(fn (User $u) => strtolower($u->email));
        $empleado = Role::where('name', 'Empleado')->where('guard_name', 'web')->first();

        foreach ($this->hd->table('accounts_user')->get() as $u) {
            $correo = strtolower(trim((string) $u->email));
            if ($correo === '') {
                continue;
            }

            $nexus = $existentes->get($correo);
            if (! $nexus) {
                // Sin contraseña: entrará con Microsoft y se vinculará por correo
                $nexus = new User;
                $nexus->forceFill([
                    'name' => $u->name ?: $correo,
                    'email' => $correo,
                    'password' => null,
                    'estado' => (bool) ($u->is_active ?? true),
                    'must_change_password' => false,
                    'email_verified_at' => now(),
                    'area_ad' => ($u->department ?? null) ?: null,
                ])->save();
                if ($empleado) {
                    $nexus->assignRole($empleado);
                }
                $existentes->put($correo, $nexus);
                $this->contar('usuarios_creados');
            }

            $this->usuarios[(int) $u->id] = $nexus->id;
        }
    }

    private function cargarCatalogos(): void
    {
        foreach ($this->filas('tickets_category') as $c) {
            $categoria = $this->porNombre(TicketCategoria::query()->get(), 'nombre', $c->name)
                ?? tap(TicketCategoria::create([
                    'nombre' => $c->name,
                    'descripcion' => $c->description ?? null,
                    'grupo' => GrupoTicket::tryFrom((string) ($c->grupo ?? '')) ?? GrupoTicket::Soporte,
                    'pregunta' => ($c->pregunta ?? '') ?: null,
                    'prioridad_defecto' => PrioridadTicket::tryFrom((string) ($c->default_priority ?? '')) ?? PrioridadTicket::Media,
                    'icono' => 'tag',
                    'orden' => (int) ($c->orden ?? 50),
                ]), fn () => $this->contar('categorias_creadas'));
            $this->categorias[(int) $c->id] = $categoria->id;
        }

        foreach ($this->filas('solicitudes_modulosiga') as $m) {
            $modulo = $this->porNombre(ModuloSiga::query()->get(), 'nombre', $m->name)
                ?? tap(ModuloSiga::create(['nombre' => $m->name, 'estado' => (bool) ($m->activo ?? true)]), fn () => $this->contar('modulos_creados'));
            $this->modulos[(int) $m->id] = $modulo->id;
        }

        foreach ($this->filas('tickets_aplicacion') as $a) {
            $app = $this->porNombre(AplicacionInterna::query()->get(), 'nombre', $a->name)
                ?? tap(AplicacionInterna::create([
                    'nombre' => $a->name,
                    'descripcion' => ($a->descripcion ?? '') ?: null,
                    'plataforma' => in_array($a->plataforma ?? null, AplicacionInterna::PLATAFORMAS, true) ? $a->plataforma : 'web',
                    'responsable_id' => $this->usuario($a->responsable_id ?? null),
                    'orden' => (int) ($a->orden ?? 0),
                    'estado' => (bool) ($a->activo ?? true),
                ]), fn () => $this->contar('aplicaciones_creadas'));
            $this->aplicaciones[(int) $a->id] = $app->id;
        }

        $empresas = Empresa::all();
        foreach ($this->filas('solicitudes_empresa') as $e) {
            $nexus = $this->porNombre($empresas, 'razon_social', $e->name) ?? $this->porNombre($empresas, 'abreviatura', $e->name);
            $this->empresas[(int) $e->id] = $nexus?->id;
            if (! $nexus) {
                $this->avisos[] = "Empresa del helpdesk sin par en Nexus: {$e->name}";
            }
        }
    }

    // =========================================================
    //  TICKETS
    // =========================================================

    private function verificarNumeracionTickets(): void
    {
        $maximos = $this->hd->table('tickets_ticket')->selectRaw('numero_grupo, max(numero) as maximo')->groupBy('numero_grupo')->pluck('maximo', 'numero_grupo');
        $importados = Ticket::whereNotNull('helpdesk_id')->pluck('helpdesk_id')->all();

        foreach ($maximos as $grupo => $maximo) {
            $choques = Ticket::whereNull('helpdesk_id')->where('grupo', $grupo)->where('numero', '<=', $maximo)->orderBy('numero')->get();
            if ($choques->isEmpty()) {
                continue;
            }

            if (! $this->desplazarExistentes) {
                // Si todo ya se importó antes, el choque no importa: esos números no se vuelven a usar
                $pendientes = $this->hd->table('tickets_ticket')->where('numero_grupo', $grupo)->whereNotIn('id', $importados)->whereIn('numero', $choques->pluck('numero'))->count();
                if ($pendientes > 0) {
                    throw new RuntimeException("Nexus ya tiene tickets con números del helpdesk ({$choques->pluck('codigo')->implode(', ')}). Usa --desplazar-existentes para renumerarlos después del último del helpdesk.");
                }

                continue;
            }

            $this->renumerar($choques, (int) $maximo, 'numero', fn (Ticket $t, string $anterior) => $t->historial()->create([
                'usuario_id' => null, 'campo' => 'numero', 'valor_anterior' => $anterior, 'valor_nuevo' => $t->codigo,
            ]));
            $this->contar('tickets_renumerados', $choques->count());
        }
    }

    private function importarTickets(): void
    {
        $importados = Ticket::whereNotNull('helpdesk_id')->pluck('helpdesk_id')->flip();
        $nombresUsuarios = User::pluck('name', 'id');

        foreach ($this->hd->table('tickets_ticket')->orderBy('id')->cursor() as $t) {
            if (isset($importados[$t->id])) {
                $this->contar('tickets_omitidos');

                continue;
            }

            $estado = EstadoTicket::tryFrom((string) $t->status) ?? EstadoTicket::Nuevo;
            $creado = $this->fecha($t->created_at);
            $actualizado = $this->fecha($t->updated_at ?? null) ?? $creado;

            $ticket = new Ticket;
            $ticket->forceFill([
                'helpdesk_id' => $t->id,
                'grupo' => GrupoTicket::tryFrom((string) ($t->numero_grupo ?? '')) ?? GrupoTicket::Soporte,
                'numero' => (int) ($t->numero ?? $t->id),
                'titulo' => mb_substr((string) $t->title, 0, 200),
                'descripcion' => (string) $t->description,
                'estado' => $estado,
                'prioridad' => PrioridadTicket::tryFrom((string) $t->priority) ?? PrioridadTicket::Media,
                'categoria_id' => $this->categorias[(int) $t->category_id] ?? throw new RuntimeException("Ticket {$t->id}: categoría {$t->category_id} inexistente."),
                'modulo_siga_id' => isset($t->modulo_siga_id) ? ($this->modulos[(int) $t->modulo_siga_id] ?? null) : null,
                'actualizacion_siga' => ($t->actualizacion_siga ?? '') ?: null,
                'aplicacion_interna_id' => isset($t->aplicacion_id) ? ($this->aplicaciones[(int) $t->aplicacion_id] ?? null) : null,
                'sede_id' => $this->sede($t->sede ?? null),
                'creador_id' => $this->usuario($t->creator_id) ?? throw new RuntimeException("Ticket {$t->id}: creador {$t->creator_id} inexistente."),
                'asignado_id' => $this->usuario($t->assigned_id ?? null),
                'solucion' => ($t->solution ?? '') ?: null,
                'resuelto_at' => $this->fecha($t->resolved_at ?? null),
                'cerrado_at' => $estado === EstadoTicket::Cerrado ? $actualizado : null,
                'recordatorio_cierre_at' => $this->fecha($t->recordatorio_cierre_at ?? null),
                'cerrado_por_silencio' => (bool) ($t->cerrado_por_silencio ?? false),
                // El reloj del SLA queda detenido en lo que no está en atención activa
                'pausado_desde' => in_array($estado, [EstadoTicket::EsperandoUsuario, EstadoTicket::Resuelto, EstadoTicket::Cerrado], true) ? $actualizado : null,
                'created_at' => $creado,
                'updated_at' => $actualizado,
            ]);
            $this->sla->calcularPlazos($ticket);
            $ticket->saveQuietly();

            $this->importarConversacion($ticket, (int) $t->id, $nombresUsuarios);
            $this->contar('tickets_importados');
        }
    }

    /**
     * Comentarios, adjuntos e historial de un ticket.
     *
     * @param  Collection<int, string>  $nombresUsuarios
     */
    private function importarConversacion(Ticket $ticket, int $idOrigen, Collection $nombresUsuarios): void
    {
        $comentarios = [];
        foreach ($this->hd->table('tickets_comment')->where('ticket_id', $idOrigen)->orderBy('created_at')->get() as $c) {
            $autor = $this->usuario($c->author_id);
            if (! $autor) {
                continue;
            }
            $comentario = $ticket->comentarios()->forceCreate([
                'ticket_id' => $ticket->id,
                'autor_id' => $autor,
                'cuerpo' => ($c->body ?? '') ?: null,
                'es_interno' => (bool) $c->is_internal,
                'created_at' => $this->fecha($c->created_at),
                'updated_at' => $this->fecha($c->created_at),
            ]);
            $comentarios[(int) $c->id] = $comentario->id;

            // Primera respuesta: el primer mensaje público de alguien que no es quien reportó
            if (! $c->is_internal && $autor !== $ticket->creador_id && ! $ticket->primera_respuesta_at) {
                $ticket->primera_respuesta_at = $this->fecha($c->created_at);
            }
            $this->contar('comentarios');
        }

        if ($ticket->isDirty('primera_respuesta_at')) {
            $ticket->saveQuietly();
        }

        foreach ($this->hd->table('tickets_attachment')->where('ticket_id', $idOrigen)->get() as $a) {
            $ruta = $this->copiarAdjunto($ticket, (string) $a->file);
            if (! $ruta) {
                continue;
            }
            $ticket->adjuntos()->forceCreate([
                'ticket_id' => $ticket->id,
                'comentario_id' => isset($a->comment_id) ? ($comentarios[(int) $a->comment_id] ?? null) : null,
                'subido_por' => $this->usuario($a->uploaded_by_id) ?? $ticket->creador_id,
                'ruta' => $ruta,
                'nombre_original' => mb_substr((string) $a->file_name, 0, 255),
                'mime' => $this->mime((string) $a->file_name),
                'tamano' => (int) $a->file_size,
                'created_at' => $this->fecha($a->uploaded_at ?? null),
                'updated_at' => $this->fecha($a->uploaded_at ?? null),
            ]);
            $this->contar('adjuntos');
        }

        foreach ($this->hd->table('tickets_tickethistory')->where('ticket_id', $idOrigen)->orderBy('changed_at')->get() as $h) {
            [$campo, $anterior, $nuevo] = $this->traducirCambio((string) $h->field_changed, $h->old_value, $h->new_value, $nombresUsuarios);
            $ticket->historial()->forceCreate([
                'ticket_id' => $ticket->id,
                'usuario_id' => $this->usuario($h->changed_by_id ?? null),
                'campo' => $campo,
                'valor_anterior' => $anterior,
                'valor_nuevo' => $nuevo,
                'created_at' => $this->fecha($h->changed_at),
            ]);
        }

        $ticket->historial()->forceCreate([
            'ticket_id' => $ticket->id, 'usuario_id' => null, 'campo' => 'creado',
            'valor_anterior' => null, 'valor_nuevo' => "{$ticket->codigo} (importado del helpdesk)", 'created_at' => $ticket->created_at,
        ]);
    }

    /**
     * El helpdesk guardaba valores crudos ('en_progreso'); Nexus muestra etiquetas ("En progreso").
     *
     * @param  Collection<int, string>  $nombresUsuarios
     * @return array{0: string, 1: string|null, 2: string|null}
     */
    private function traducirCambio(string $campo, ?string $anterior, ?string $nuevo, Collection $nombresUsuarios): array
    {
        $etiqueta = fn (?string $v, string $enum) => $v === null || $v === '' ? null : ($enum::tryFrom($v)?->etiqueta() ?? $v);

        return match ($campo) {
            'status' => ['estado', $etiqueta($anterior, EstadoTicket::class), $etiqueta($nuevo, EstadoTicket::class)],
            'priority' => ['prioridad', $etiqueta($anterior, PrioridadTicket::class), $etiqueta($nuevo, PrioridadTicket::class)],
            'assigned' => ['asignado', $anterior ?: null, $nuevo ?: null],
            default => [mb_substr($campo, 0, 50), $anterior !== null ? mb_substr($anterior, 0, 200) : null, $nuevo !== null ? mb_substr($nuevo, 0, 200) : null],
        };
    }

    private function copiarAdjunto(Ticket $ticket, string $archivo): ?string
    {
        if (! $this->carpetaMedia) {
            $this->avisos[] = 'Adjuntos no copiados: indica la carpeta media del helpdesk con --media.';

            return null;
        }

        $origen = $this->carpetaMedia.DIRECTORY_SEPARATOR.str_replace(['/', '\\'], DIRECTORY_SEPARATOR, $archivo);
        if (! is_file($origen)) {
            $this->avisos[] = "Adjunto no encontrado: {$archivo}";
            $this->contar('adjuntos_faltantes');

            return null;
        }

        $destino = "tickets/{$ticket->id}/".basename($archivo);
        // En simulación no se escribe nada en el disco (la base se revierte, los archivos no)
        if (! $this->simular) {
            Storage::disk(TicketAdjunto::DISCO)->put($destino, file_get_contents($origen));
        }

        return $destino;
    }

    // =========================================================
    //  SOLICITUDES
    // =========================================================

    private function verificarNumeracionSolicitudes(): void
    {
        $maximo = (int) $this->hd->table('solicitudes_solicitud')->max('id');
        $choques = Solicitud::whereNull('helpdesk_id')->where('numero', '<=', $maximo)->orderBy('numero')->get();
        if ($choques->isEmpty()) {
            return;
        }

        $importadas = Solicitud::whereNotNull('helpdesk_id')->pluck('helpdesk_id')->all();
        if (! $this->desplazarExistentes) {
            $pendientes = $this->hd->table('solicitudes_solicitud')->whereNotIn('id', $importadas)->whereIn('id', $choques->pluck('numero'))->count();
            if ($pendientes > 0) {
                throw new RuntimeException("Nexus ya tiene solicitudes con números del helpdesk ({$choques->pluck('codigo')->implode(', ')}). Usa --desplazar-existentes para renumerarlas.");
            }

            return;
        }

        $this->renumerar($choques, $maximo, 'numero', fn (Solicitud $s, string $anterior) => $s->historial()->create([
            'usuario_id' => null, 'accion' => 'renumerada', 'detalle' => "Antes {$anterior}: se liberó el número para el helpdesk.",
        ]));
        $this->contar('solicitudes_renumeradas', $choques->count());
    }

    private function importarSolicitudes(): void
    {
        $importadas = Solicitud::whereNotNull('helpdesk_id')->pluck('helpdesk_id')->flip();
        $gerentesPorArea = collect($this->filas('solicitudes_aprobadorarea'))->mapWithKeys(fn ($a) => [$this->clave($a->area) => $this->usuario($a->gerente_id ?? null)]);

        foreach ($this->hd->table('solicitudes_solicitud')->orderBy('id')->cursor() as $s) {
            if (isset($importadas[$s->id])) {
                $this->contar('solicitudes_omitidas');

                continue;
            }
            if ($s->estado === 'borrador') {
                continue;
            }

            $estado = match ($s->estado) {
                'pend_administracion', 'pend_gerencia' => EstadoSolicitud::PendGerencia,
                default => EstadoSolicitud::tryFrom((string) $s->estado) ?? EstadoSolicitud::PendGerencia,
            };
            $creada = $this->fecha($s->created_at);
            $actualizada = $this->fecha($s->updated_at ?? null) ?? $creada;
            $aprobada = in_array($estado, [EstadoSolicitud::Aprobada, EstadoSolicitud::EnAtencion, EstadoSolicitud::Completada], true);
            $solicitante = $this->usuario($s->solicitante_id) ?? throw new RuntimeException("Solicitud {$s->id}: solicitante inexistente.");

            $solicitud = new Solicitud;
            $solicitud->forceFill([
                'helpdesk_id' => $s->id,
                'numero' => (int) $s->id,
                'solicitante_id' => $solicitante,
                'para_quien' => $s->para_quien === 'ingreso_nuevo' ? 'ingreso_nuevo' : 'para_mi',
                'persona_nombre' => ($s->persona_nombre ?? '') ?: (User::find($solicitante)?->name ?? 'Sin nombre'),
                'fecha_ingreso' => $s->fecha_ingreso ?? null,
                'documento' => ($s->documento ?? '') ?: null,
                'cargo' => ($s->cargo ?? '') ?: null,
                'empresa_id' => isset($s->empresa_id) ? ($this->empresas[(int) $s->empresa_id] ?? null) : null,
                'area_id' => $this->area($s->area ?? null, $gerentesPorArea),
                'sede_id' => $this->sede($s->sede ?? null),
                'supervisor' => ($s->supervisor ?? '') ?: null,
                'contacto' => ($s->contacto ?? '') ?: null,
                'canal_notificacion' => $s->canal_notificacion === 'correo' ? 'correo' : 'teams',
                'estado' => $estado,
                'gerente_id' => $this->usuario($s->gerente_id ?? null),
                'autoaprobada' => (bool) ($s->autoaprobada ?? false),
                // El helpdesk no guardaba la fecha de aprobación ni de cierre: se usa la última modificación
                'aprobada_gerente_at' => $aprobada ? $actualizada : null,
                'rechazada_por' => $estado === EstadoSolicitud::Rechazada ? $this->usuario($s->gerente_id ?? null) : null,
                'motivo_rechazo' => ($s->motivo_rechazo ?? '') ?: null,
                'atendido_por' => $this->usuario($s->atendido_por_id ?? null),
                'en_atencion_at' => in_array($estado, [EstadoSolicitud::EnAtencion, EstadoSolicitud::Completada], true) ? $actualizada : null,
                'completada_at' => $estado === EstadoSolicitud::Completada ? $actualizada : null,
                'created_at' => $creada,
                'updated_at' => $actualizada,
            ]);
            $solicitud->saveQuietly();

            $this->importarBloques($solicitud, (int) $s->id);
            $solicitud->historial()->forceCreate([
                'solicitud_id' => $solicitud->id, 'usuario_id' => null, 'accion' => 'creada',
                'detalle' => 'Importada del helpdesk.', 'created_at' => $creada,
            ]);
            $this->contar('solicitudes_importadas');
        }
    }

    private function importarBloques(Solicitud $solicitud, int $idOrigen): void
    {
        if ($c = $this->hd->table('solicitudes_solicitudemail')->where('solicitud_id', $idOrigen)->first()) {
            $licencias = is_string($c->licencias) ? (json_decode($c->licencias, true) ?: []) : (array) $c->licencias;
            $solicitud->correo()->create(['tipo' => $c->tipo ?: 'personal', 'licencias' => array_values($licencias), 'detalle' => ($c->detalle ?? '') ?: null]);
        }

        if ($g = $this->hd->table('solicitudes_solicitudsiga')->where('solicitud_id', $idOrigen)->first()) {
            $siga = $solicitud->siga()->create(['detalle' => ($g->detalle ?? '') ?: null]);
            $siga->empresas()->sync($this->empresasDe('solicitudes_solicitudsiga_empresas', 'solicitudsiga_id', (int) $g->id));
            foreach ($this->hd->table('solicitudes_solicitudsigaacceso')->where('bloque_id', $g->id)->get() as $a) {
                if ($modulo = $this->modulos[(int) $a->modulo_id] ?? null) {
                    $siga->accesos()->create(['modulo_siga_id' => $modulo, 'permiso' => $a->permiso]);
                }
            }
        }

        if ($p = $this->hd->table('solicitudes_solicitudsap')->where('solicitud_id', $idOrigen)->first()) {
            $sap = $solicitud->sap()->create(['modo' => $p->modo ?: 'lectura', 'detalle' => ($p->detalle ?? '') ?: null]);
            $sap->empresas()->sync($this->empresasDe('solicitudes_solicitudsap_sociedades', 'solicitudsap_id', (int) $p->id));
        }

        if ($i = $this->hd->table('solicitudes_solicitudia')->where('solicitud_id', $idOrigen)->first()) {
            $solicitud->ia()->create([
                'claude' => (bool) $i->claude, 'chatgpt' => (bool) $i->chatgpt, 'gemini' => (bool) $i->gemini,
                'copilot' => (bool) $i->copilot, 'detalle' => ($i->detalle ?? '') ?: null,
            ]);
        }

        if ($e = $this->hd->table('solicitudes_solicitudequipo')->where('solicitud_id', $idOrigen)->first()) {
            $solicitud->equipo()->create([
                'laptop' => (bool) $e->laptop, 'pc' => (bool) $e->pc, 'impresora' => (bool) $e->impresora,
                'tablet' => (bool) ($e->tablet ?? false), 'otros' => (bool) ($e->otros ?? false),
                'telefonia' => $e->telefonia ?: 'ninguna', 'detalle' => ($e->detalle ?? '') ?: null,
            ]);
        }
    }

    // =========================================================
    //  AUXILIARES
    // =========================================================

    /**
     * Mueve registros de Nexus después del último número del helpdesk (en dos pasos para no chocar
     * con la restricción única).
     *
     * @param  Collection<int, Ticket|Solicitud>  $registros
     */
    private function renumerar(Collection $registros, int $maximoHelpdesk, string $columna, callable $alRenumerar): void
    {
        $anteriores = $registros->mapWithKeys(fn ($r) => [$r->id => $r->codigo]);

        foreach ($registros as $r) {
            $r->forceFill([$columna => $r->{$columna} + 10_000_000])->saveQuietly();
        }

        $siguiente = $maximoHelpdesk;
        foreach ($registros as $r) {
            $r->forceFill([$columna => ++$siguiente])->saveQuietly();
            $alRenumerar($r->fresh(), $anteriores[$r->id]);
        }
    }

    /**
     * @return list<int>
     */
    private function empresasDe(string $tabla, string $columna, int $id): array
    {
        return $this->hd->table($tabla)->where($columna, $id)->pluck('empresa_id')
            ->map(fn ($e) => $this->empresas[(int) $e] ?? null)->filter()->unique()->values()->all();
    }

    /**
     * @param  Collection<string, int|null>  $gerentesPorArea
     */
    private function area(?string $nombre, Collection $gerentesPorArea): ?int
    {
        if (! filled($nombre)) {
            return null;
        }

        $area = Area::porNombreAproximado($nombre) ?? Area::create([
            'nombre' => mb_substr($nombre, 0, 150),
            'gerente_id' => $gerentesPorArea->get($this->clave($nombre)),
        ]);

        return $area->id;
    }

    private function sede(?string $nombre): ?int
    {
        if (! filled($nombre)) {
            return null;
        }

        $clave = $this->clave($nombre);
        if (! array_key_exists($clave, $this->sedes)) {
            $this->sedes[$clave] = Sede::all()->first(fn (Sede $s) => $this->clave($s->nombre) === $clave)?->id;
            if (! $this->sedes[$clave]) {
                $this->avisos[] = "Sede del helpdesk sin par en Nexus: {$nombre}";
            }
        }

        return $this->sedes[$clave];
    }

    private function usuario(mixed $id): ?int
    {
        return $id === null ? null : ($this->usuarios[(int) $id] ?? null);
    }

    /**
     * @template T of \Illuminate\Database\Eloquent\Model
     *
     * @param  Collection<int, T>  $registros
     * @return T|null
     */
    private function porNombre(Collection $registros, string $campo, ?string $nombre): mixed
    {
        $clave = $this->clave($nombre);

        return $clave === '' ? null : $registros->first(fn ($r) => $this->clave($r->{$campo}) === $clave);
    }

    private function clave(?string $texto): string
    {
        return (string) str($texto ?? '')->ascii()->lower()->replaceMatches('/[^a-z0-9]+/', ' ')->squish();
    }

    /**
     * Filas de una tabla opcional (si el helpdesk aún no la tenía, no hay nada que traer).
     *
     * @return Collection<int, object>
     */
    private function filas(string $tabla): Collection
    {
        return $this->hd->getSchemaBuilder()->hasTable($tabla) ? $this->hd->table($tabla)->get() : collect();
    }

    private function fecha(mixed $valor): ?Carbon
    {
        return $valor ? Carbon::parse($valor) : null;
    }

    private function mime(string $archivo): ?string
    {
        return match (strtolower(pathinfo($archivo, PATHINFO_EXTENSION))) {
            'jpg', 'jpeg' => 'image/jpeg',
            'png' => 'image/png',
            'gif' => 'image/gif',
            'webp' => 'image/webp',
            'pdf' => 'application/pdf',
            'doc' => 'application/msword',
            'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'xls' => 'application/vnd.ms-excel',
            'xlsx' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'csv' => 'text/csv',
            'txt' => 'text/plain',
            default => null,
        };
    }

    private function contar(string $clave, int $cuanto = 1): void
    {
        $this->conteo[$clave] = ($this->conteo[$clave] ?? 0) + $cuanto;
    }
}
