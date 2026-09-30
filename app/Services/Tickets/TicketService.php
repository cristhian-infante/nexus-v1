<?php

namespace App\Services\Tickets;

use App\Enums\ActualizacionSiga;
use App\Enums\EstadoTicket;
use App\Enums\GrupoTicket;
use App\Enums\PreguntaCategoria;
use App\Enums\PrioridadTicket;
use App\Events\TicketActualizado;
use App\Models\AplicacionInterna;
use App\Models\Asignacion;
use App\Models\Equipo;
use App\Models\ModuloSiga;
use App\Models\Sede;
use App\Models\Ticket;
use App\Models\TicketAdjunto;
use App\Models\TicketCategoria;
use App\Models\TicketComentario;
use App\Models\TicketHistorial;
use App\Models\User;
use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class TicketService
{
    private const POR_PAGINA = 15;

    /** Reintentos si dos tickets del mismo grupo toman el mismo correlativo a la vez. */
    private const REINTENTOS_NUMERO = 5;

    public function __construct(
        protected SlaService $sla,
        protected AsignacionAutomatica $asignacionAutomatica,
        protected TicketNotificador $notificador,
    ) {}

    // =========================================================
    //  LECTURA
    // =========================================================

    /**
     * Bandeja de tickets. TI ve todos (con filtros de atención); el resto, solo los suyos.
     *
     * @return array<string, mixed>
     */
    public function listar(Request $request, User $user): array
    {
        $query = Ticket::query()
            ->visiblesPara($user)
            ->with(['categoria:id,nombre,icono', 'creador:id,name', 'asignado:id,name', 'sede:id,nombre'])
            // Solo los comentarios públicos: el contador lo ve también quien reportó
            ->withCount(['comentarios as respuestas_count' => fn (Builder $q) => $q->where('es_interno', false)]);

        $filtros = $this->aplicarFiltros($query, $request, $user);

        $esTi = $user->can('soporte.tickets.ver-todos');
        $puedeRepartir = $user->can('soporte.tickets.repartir');

        return [
            'tickets' => $query
                // Primero lo que sigue en atención, y dentro de eso lo más urgente
                ->orderByRaw("CASE WHEN estado IN ('resuelto', 'cerrado') THEN 1 ELSE 0 END")
                ->orderByRaw("CASE prioridad WHEN 'critica' THEN 0 WHEN 'alta' THEN 1 WHEN 'media' THEN 2 ELSE 3 END")
                ->orderByDesc('created_at')
                ->paginate(self::POR_PAGINA)
                ->withQueryString()
                ->through(fn (Ticket $ticket) => $this->resumen($ticket)),
            'search' => $filtros['search'],
            'filters' => array_diff_key($filtros, ['search' => true]),
            'esTi' => $esTi,
            'puedeRepartir' => $puedeRepartir,
            'tecnicos' => $puedeRepartir ? $this->tecnicos() : [],
            'resumen' => $this->contadores($user),
            'estados' => EstadoTicket::opciones(),
            'prioridades' => PrioridadTicket::opciones(),
            'grupos' => GrupoTicket::opciones(),
        ];
    }

    /**
     * Todo lo que necesita la pantalla del ticket, ya filtrado por lo que el usuario puede ver.
     *
     * @return array<string, mixed>
     */
    public function detalle(Ticket $ticket, User $user): array
    {
        $ticket->load([
            'categoria:id,nombre,icono,grupo,pregunta',
            'moduloSiga:id,nombre',
            'aplicacionInterna:id,nombre',
            'sede:id,nombre',
            'equipo:id,etiqueta,tipo_activo_id,modelo_id',
            'equipo.tipoActivo:id,nombre',
            'equipo.modelo:id,nombre,fabricante_id',
            'equipo.modelo.fabricante:id,nombre',
            'creador:id,name,email',
            'asignado:id,name,email',
            'historial.usuario:id,name',
        ]);

        $verNotas = $user->can('verNotasInternas', $ticket);

        $comentarios = $ticket->comentarios()
            ->when(! $verNotas, fn (Builder $q) => $q->where('es_interno', false))
            ->with(['autor:id,name', 'adjuntos'])
            ->get()
            ->map(fn (TicketComentario $c) => [
                'id' => $c->id,
                'cuerpo' => $c->cuerpo,
                'es_interno' => $c->es_interno,
                'autor' => $c->autor?->name,
                'es_mio' => $c->autor_id === $user->id,
                // Distingue en el hilo a quien reportó de quien atiende
                'es_de_quien_reporto' => $c->autor_id === $ticket->creador_id,
                'created_at' => $c->created_at?->toIso8601String(),
                'adjuntos' => $c->adjuntos->map(fn (TicketAdjunto $a) => $this->adjunto($a))->values(),
            ]);

        $puedeAsignar = $user->can('asignar', $ticket);

        return [
            'ticket' => [
                ...$this->resumen($ticket),
                'descripcion' => $ticket->descripcion,
                'solucion' => $ticket->solucion,
                'grupo_etiqueta' => $ticket->grupo->etiqueta(),
                'modulo_siga' => $ticket->moduloSiga?->nombre,
                'actualizacion_siga' => $ticket->actualizacion_siga?->etiqueta(),
                'aplicacion' => $ticket->aplicacionInterna?->nombre,
                'equipo' => $ticket->equipo ? [
                    'id' => $ticket->equipo->id,
                    'etiqueta' => $ticket->equipo->etiqueta,
                    'tipo' => $ticket->equipo->tipoActivo?->nombre,
                    'modelo' => $ticket->equipo->modelo?->nombre_completo,
                ] : null,
                'creador_correo' => $ticket->creador?->email,
                'resuelto_at' => $ticket->resuelto_at?->toIso8601String(),
                'sla_detalle' => $this->sla->estado($ticket),
                'cierre_automatico_at' => $this->fechaCierreAutomatico($ticket)?->toIso8601String(),
                'cerrado_por_silencio' => $ticket->cerrado_por_silencio,
                'cerrado_at' => $ticket->cerrado_at?->toIso8601String(),
                'adjuntos' => $ticket->adjuntos()->whereNull('comentario_id')->get()
                    ->map(fn (TicketAdjunto $a) => $this->adjunto($a))->values(),
            ],
            'comentarios' => $comentarios,
            'historial' => $ticket->historial->map(fn (TicketHistorial $h) => [
                'id' => $h->id,
                'campo' => $h->campo,
                'valor_anterior' => $h->valor_anterior,
                'valor_nuevo' => $h->valor_nuevo,
                'usuario' => $h->usuario?->name ?? 'Sistema',
                'created_at' => $h->created_at?->toIso8601String(),
            ]),
            'puede' => [
                'gestionar' => $user->can('gestionar', $ticket),
                'tomar' => $user->can('tomar', $ticket),
                'asignar' => $puedeAsignar,
                'cerrar' => $user->can('cerrar', $ticket),
                'comentar' => $user->can('comentar', $ticket),
                'notaInterna' => $user->can('gestionar', $ticket),
                'verNotasInternas' => $verNotas,
                'confirmar' => $user->can('confirmar', $ticket),
                'reabrir' => $user->can('reabrir', $ticket),
            ],
            'tecnicos' => $puedeAsignar ? $this->tecnicos() : [],
            'estados' => EstadoTicket::opciones(),
            'prioridades' => PrioridadTicket::opciones(),
            'limitesAdjuntos' => $this->limitesAdjuntos(),
        ];
    }

    /**
     * Equipos que coinciden con la búsqueda (etiqueta, serie o modelo), para vincularlos a un ticket.
     *
     * @return list<array{id: int, etiqueta: string, descripcion: string}>
     */
    public function buscarEquipos(string $termino): array
    {
        $termino = trim($termino);
        if (mb_strlen($termino) < 2) {
            return [];
        }

        return Equipo::query()
            ->with(['tipoActivo:id,nombre', 'modelo:id,nombre,fabricante_id', 'modelo.fabricante:id,nombre'])
            ->where(fn (Builder $q) => $q
                ->whereLike('etiqueta', "%{$termino}%")
                ->orWhereLike('numero_serie', "%{$termino}%")
                ->orWhereHas('modelo', fn (Builder $m) => $m->whereLike('nombre', "%{$termino}%")))
            ->orderBy('etiqueta')
            ->limit(15)
            ->get(['id', 'etiqueta', 'numero_serie', 'tipo_activo_id', 'modelo_id'])
            ->map(fn (Equipo $e) => [
                'id' => $e->id,
                'etiqueta' => $e->etiqueta,
                'descripcion' => trim(implode(' · ', array_filter([$e->tipoActivo?->nombre, $e->modelo?->nombre_completo, $e->numero_serie ? "S/N {$e->numero_serie}" : null]))),
            ])
            ->all();
    }

    /**
     * Datos del formulario de nuevo ticket.
     *
     * @return array<string, mixed>
     */
    public function opcionesFormulario(User $user): array
    {
        return [
            'categorias' => TicketCategoria::query()
                ->where('estado', true)
                ->orderBy('grupo')
                ->orderBy('orden')
                ->orderBy('nombre')
                ->get()
                ->map(fn (TicketCategoria $c) => [
                    'id' => $c->id,
                    'nombre' => $c->nombre,
                    'descripcion' => $c->descripcion,
                    'grupo' => $c->grupo->value,
                    'pregunta' => $c->pregunta?->value,
                    'icono' => $c->icono,
                ]),
            'grupos' => GrupoTicket::opciones(),
            'modulosSiga' => ModuloSiga::where('estado', true)->orderBy('nombre')->get(['id', 'nombre']),
            'aplicaciones' => AplicacionInterna::where('estado', true)->orderBy('orden')->orderBy('nombre')->get(['id', 'nombre', 'descripcion']),
            'actualizacionesSiga' => ActualizacionSiga::opciones(),
            'sedes' => Sede::orderBy('nombre')->get(['id', 'nombre']),
            'sedeUsuario' => $user->persona?->sede_id,
            'misEquipos' => $this->equiposDe($user),
            'limitesAdjuntos' => $this->limitesAdjuntos(),
        ];
    }

    // =========================================================
    //  ESCRITURA
    // =========================================================

    /**
     * Registra un ticket con el correlativo siguiente de su grupo.
     *
     * @param  array{categoria_id: int, titulo: string, descripcion: string, modulo_siga_id?: int|null, actualizacion_siga?: string|null, aplicacion_interna_id?: int|null, sede_id?: int|null, equipo_id?: int|null}  $datos
     * @param  list<UploadedFile>  $archivos
     */
    public function crear(array $datos, User $user, array $archivos = []): Ticket
    {
        $categoria = TicketCategoria::findOrFail($datos['categoria_id']);

        // Lo que no corresponde a la pregunta de la categoría no se guarda
        $esSiga = $categoria->pregunta === PreguntaCategoria::ModuloSiga;
        $esApp = $categoria->pregunta === PreguntaCategoria::Aplicacion;
        $aplicacion = $esApp && ! empty($datos['aplicacion_interna_id'])
            ? AplicacionInterna::find($datos['aplicacion_interna_id'])
            : null;

        for ($intento = 1; ; $intento++) {
            try {
                $ticket = DB::transaction(function () use ($datos, $user, $archivos, $categoria, $esSiga, $aplicacion) {
                    $ticket = Ticket::create([
                        'grupo' => $categoria->grupo,
                        'numero' => $this->siguienteNumero($categoria->grupo),
                        'titulo' => $datos['titulo'],
                        'descripcion' => $datos['descripcion'],
                        'estado' => EstadoTicket::Nuevo,
                        'prioridad' => $categoria->prioridad_defecto,
                        'categoria_id' => $categoria->id,
                        'modulo_siga_id' => $esSiga ? ($datos['modulo_siga_id'] ?? null) : null,
                        'actualizacion_siga' => $esSiga ? ($datos['actualizacion_siga'] ?? null) : null,
                        'aplicacion_interna_id' => $aplicacion?->id,
                        'sede_id' => $datos['sede_id'] ?? $user->persona?->sede_id,
                        'equipo_id' => $datos['equipo_id'] ?? null,
                        'creador_id' => $user->id,
                        // La app con responsable va directo a quien la mantiene, sin pasar por el reparto
                        'asignado_id' => $aplicacion?->responsable_id,
                    ]);

                    $this->registrar($ticket, $user, 'creado', null, $ticket->codigo);
                    if ($ticket->asignado_id) {
                        $this->registrar($ticket, null, 'asignado', null, $aplicacion->responsable?->name);
                    } elseif ($tecnico = $this->asignacionAutomatica->elegirTecnico($ticket)) {
                        // Reparto por zona, categoría y carga; si nadie coincide, queda para el Jefe
                        $ticket->asignado_id = $tecnico->id;
                        $this->registrar($ticket, null, 'asignado', null, $tecnico->name);
                    }

                    $this->sla->calcularPlazos($ticket);
                    $ticket->save();

                    $this->guardarAdjuntos($ticket, $user, $archivos);

                    return $ticket;
                });

                // Fuera de la transacción: un intento que se revirtió no debe avisar nada
                TicketActualizado::avisar($ticket, 'creado', $user);
                $this->notificador->creado($ticket, $user);

                return $ticket;
            } catch (UniqueConstraintViolationException $e) {
                // Otro ticket del mismo grupo se llevó el número: se recalcula
                if ($intento >= self::REINTENTOS_NUMERO) {
                    throw $e;
                }
            }
        }
    }

    /**
     * Cambios de quien atiende: estado, prioridad, solución y (si reparte) el técnico asignado.
     *
     * @param  array{estado?: string, prioridad?: string, solucion?: string|null, asignado_id?: int|null}  $datos
     */
    public function gestionar(Ticket $ticket, array $datos, User $user): Ticket
    {
        return DB::transaction(function () use ($ticket, $datos, $user) {
            $estadoAntes = $ticket->estado;
            $asignadoAntes = $ticket->asignado_id;

            $solucion = trim((string) ($datos['solucion'] ?? ''));
            if ($solucion !== '' && $solucion !== $ticket->solucion) {
                $this->registrar($ticket, $user, 'solucion', null, blank($ticket->solucion) ? 'Registrada' : 'Actualizada');
                $ticket->solucion = $solucion;
            }

            $nuevoEstado = isset($datos['estado']) ? EstadoTicket::from($datos['estado']) : $ticket->estado;

            // Cerrar a mano es de quien reparte (usuario que se fue, duplicados). Lo normal es que
            // cierre quien reportó, al confirmar.
            if ($nuevoEstado === EstadoTicket::Cerrado && $ticket->estado !== EstadoTicket::Cerrado && ! $user->can('cerrar', $ticket)) {
                throw ValidationException::withMessages([
                    'estado' => 'El ticket lo cierra quien lo reportó al confirmar la solución. Márcalo como Resuelto.',
                ]);
            }

            // No se da nada por resuelto sin decir qué se hizo
            if (in_array($nuevoEstado, [EstadoTicket::Resuelto, EstadoTicket::Cerrado], true) && blank($ticket->solucion)) {
                throw ValidationException::withMessages([
                    'solucion' => 'Registra la solución aplicada para marcar el ticket como resuelto.',
                ]);
            }

            if (array_key_exists('asignado_id', $datos) && $user->can('asignar', $ticket)) {
                $this->asignar($ticket, $datos['asignado_id'] ? (int) $datos['asignado_id'] : null, $user);
            }

            if (array_key_exists('equipo_id', $datos)) {
                $this->vincularEquipo($ticket, $datos['equipo_id'] ? (int) $datos['equipo_id'] : null, $user);
            }

            if (isset($datos['prioridad'])) {
                $prioridad = PrioridadTicket::from($datos['prioridad']);
                if ($prioridad !== $ticket->prioridad) {
                    $this->registrar($ticket, $user, 'prioridad', $ticket->prioridad->etiqueta(), $prioridad->etiqueta());
                    $ticket->prioridad = $prioridad;
                    $this->sla->calcularPlazos($ticket);
                }
            }

            $this->cambiarEstado($ticket, $nuevoEstado, $user);

            $ticket->save();

            TicketActualizado::avisar($ticket, 'gestionado', $user);
            if ($ticket->asignado_id && $ticket->asignado_id !== $asignadoAntes) {
                $this->notificador->asignado($ticket, $user);
            }
            $this->notificador->estadoCambiado($ticket, $estadoAntes, $user);

            return $ticket;
        });
    }

    /** Quien reparte asigna (o quita) el responsable. */
    public function asignarA(Ticket $ticket, ?int $tecnicoId, User $user): Ticket
    {
        return DB::transaction(function () use ($ticket, $tecnicoId, $user) {
            $asignadoAntes = $ticket->asignado_id;
            $this->asignar($ticket, $tecnicoId, $user);
            $ticket->save();

            TicketActualizado::avisar($ticket, 'asignado', $user);
            if ($ticket->asignado_id && $ticket->asignado_id !== $asignadoAntes) {
                $this->notificador->asignado($ticket, $user);
            }

            return $ticket;
        });
    }

    /** El técnico toma un ticket sin asignar y empieza a atenderlo. */
    public function tomar(Ticket $ticket, User $user): Ticket
    {
        return DB::transaction(function () use ($ticket, $user) {
            $this->asignar($ticket, $user->id, $user);
            if ($ticket->estado === EstadoTicket::Nuevo) {
                $this->cambiarEstado($ticket, EstadoTicket::EnProgreso, $user);
            }
            $ticket->save();

            TicketActualizado::avisar($ticket, 'tomado', $user);
            $this->notificador->tomado($ticket, $user);

            return $ticket;
        });
    }

    /**
     * @param  list<UploadedFile>  $archivos
     */
    public function comentar(Ticket $ticket, User $user, ?string $cuerpo, bool $esInterno, array $archivos = []): TicketComentario
    {
        $cuerpo = trim((string) $cuerpo);
        if ($cuerpo === '' && $archivos === []) {
            throw ValidationException::withMessages(['cuerpo' => 'Escribe un comentario o adjunta un archivo.']);
        }

        return DB::transaction(function () use ($ticket, $user, $cuerpo, $esInterno, $archivos) {
            $comentario = $ticket->comentarios()->create([
                'autor_id' => $user->id,
                'cuerpo' => $cuerpo !== '' ? $cuerpo : null,
                'es_interno' => $esInterno,
            ]);

            $this->guardarAdjuntos($ticket, $user, $archivos, $comentario);

            if (! $esInterno && $ticket->creador_id !== $user->id) {
                $this->sla->registrarPrimeraRespuesta($ticket);
            }

            // Si TI esperaba al usuario y este responde, el ticket vuelve a atención
            if (! $esInterno && $ticket->creador_id === $user->id && $ticket->estado === EstadoTicket::EsperandoUsuario) {
                $this->cambiarEstado($ticket, EstadoTicket::EnProgreso, $user);
                $ticket->save();
            }

            $ticket->touch();

            TicketActualizado::avisar($ticket, $esInterno ? 'nota_interna' : 'comentado', $user);
            $this->notificador->comentado($ticket, $user, $comentario->cuerpo, $esInterno);

            return $comentario;
        });
    }

    /** Quien reportó confirma que su problema quedó solucionado: eso cierra el ticket. */
    public function confirmar(Ticket $ticket, User $user): Ticket
    {
        return DB::transaction(function () use ($ticket, $user) {
            $this->cambiarEstado($ticket, EstadoTicket::Cerrado, $user);
            $ticket->save();

            TicketActualizado::avisar($ticket, 'confirmado', $user);
            $this->notificador->confirmado($ticket, $user);

            return $ticket;
        });
    }

    /**
     * Cierre por silencio (tickets:cerrar-resueltos): quien reportó no confirmó a tiempo.
     * Lo hace el sistema, por eso el historial queda sin usuario.
     */
    public function cerrarPorSilencio(Ticket $ticket): Ticket
    {
        return DB::transaction(function () use ($ticket) {
            $this->cambiarEstado($ticket, EstadoTicket::Cerrado, null);
            $ticket->cerrado_por_silencio = true;
            $ticket->save();

            TicketActualizado::avisar($ticket, 'confirmado', null);
            $this->notificador->cerradoPorSilencio($ticket);

            return $ticket;
        });
    }

    /** Primer paso del cierre por silencio: se deja constancia del recordatorio. */
    public function registrarRecordatorioCierre(Ticket $ticket): Ticket
    {
        $ticket->recordatorio_cierre_at = now();
        $ticket->save();
        $this->registrar($ticket, null, 'recordatorio', null, 'Se pidió confirmar la solución');
        $this->notificador->recordatorio($ticket);

        return $ticket;
    }

    /** El problema sigue: vuelve a atención con el motivo como comentario, para no dar otra vuelta a ciegas. */
    public function reabrir(Ticket $ticket, User $user, string $motivo): Ticket
    {
        return DB::transaction(function () use ($ticket, $user, $motivo) {
            // La solución anterior se conserva: es el contexto de lo que no funcionó
            $this->cambiarEstado($ticket, EstadoTicket::EnProgreso, $user);
            $ticket->save();

            $ticket->comentarios()->create([
                'autor_id' => $user->id,
                'cuerpo' => '[Ticket reabierto] '.trim($motivo),
                'es_interno' => false,
            ]);

            TicketActualizado::avisar($ticket, 'reabierto', $user);
            $this->notificador->reabierto($ticket, $user, $motivo);

            return $ticket;
        });
    }

    // =========================================================
    //  AUXILIARES
    // =========================================================

    private function cambiarEstado(Ticket $ticket, EstadoTicket $nuevo, ?User $user): void
    {
        $anterior = $ticket->estado;
        if ($nuevo === $anterior) {
            return;
        }

        $ticket->estado = $nuevo;
        $this->sla->alCambiarEstado($ticket, $anterior, $nuevo);

        if ($nuevo === EstadoTicket::Resuelto) {
            $ticket->resuelto_at = now();
            $ticket->cerrado_at = null;
        } elseif ($nuevo === EstadoTicket::Cerrado) {
            $ticket->resuelto_at ??= now();
            $ticket->cerrado_at = now();
        } else {
            $ticket->resuelto_at = null;
            $ticket->cerrado_at = null;
            $ticket->recordatorio_cierre_at = null;
            $ticket->cerrado_por_silencio = false;
        }

        $this->registrar($ticket, $user, 'estado', $anterior->etiqueta(), $nuevo->etiqueta());
    }

    private function asignar(Ticket $ticket, ?int $tecnicoId, User $user): void
    {
        if ($ticket->asignado_id === $tecnicoId) {
            return;
        }

        $anterior = $ticket->asignado?->name;
        $ticket->asignado_id = $tecnicoId;
        $ticket->unsetRelation('asignado');

        $this->registrar($ticket, $user, 'asignado', $anterior, $tecnicoId ? User::find($tecnicoId)?->name : null);
    }

    /**
     * Cuándo se cerrará solo un ticket resuelto que nadie confirma (ver tickets:cerrar-resueltos).
     */
    private function fechaCierreAutomatico(Ticket $ticket): ?CarbonInterface
    {
        if ($ticket->estado !== EstadoTicket::Resuelto || ! $ticket->resuelto_at) {
            return null;
        }

        $porPlazo = $ticket->resuelto_at->copy()->addDays((int) config('tickets.cierre.dias_cierre'));
        $porAviso = $ticket->recordatorio_cierre_at?->copy()->addDays((int) config('tickets.cierre.dias_gracia'));

        return $porAviso && $porAviso->gt($porPlazo) ? $porAviso : $porPlazo;
    }

    private function vincularEquipo(Ticket $ticket, ?int $equipoId, User $user): void
    {
        if ($ticket->equipo_id === $equipoId) {
            return;
        }

        $anterior = $ticket->equipo?->etiqueta;
        $ticket->equipo_id = $equipoId;
        $ticket->unsetRelation('equipo');

        $this->registrar($ticket, $user, 'equipo', $anterior, $equipoId ? Equipo::find($equipoId)?->etiqueta : null);
    }

    private function registrar(Ticket $ticket, ?User $user, string $campo, ?string $anterior, ?string $nuevo): void
    {
        $ticket->historial()->create([
            'usuario_id' => $user?->id,
            'campo' => $campo,
            'valor_anterior' => $anterior !== null ? mb_substr($anterior, 0, 200) : null,
            'valor_nuevo' => $nuevo !== null ? mb_substr($nuevo, 0, 200) : null,
        ]);
    }

    /**
     * El bloqueo evita la carrera en PostgreSQL; la restricción única (grupo, numero) es la red de
     * seguridad que hace reintentar en crear().
     */
    private function siguienteNumero(GrupoTicket $grupo): int
    {
        $ultimo = Ticket::where('grupo', $grupo->value)->lockForUpdate()->orderByDesc('numero')->value('numero');

        return ((int) $ultimo) + 1;
    }

    /**
     * @param  list<UploadedFile>  $archivos
     */
    private function guardarAdjuntos(Ticket $ticket, User $user, array $archivos, ?TicketComentario $comentario = null): void
    {
        foreach ($archivos as $archivo) {
            $ticket->adjuntos()->create([
                'comentario_id' => $comentario?->id,
                'subido_por' => $user->id,
                'ruta' => $archivo->store("tickets/{$ticket->id}", TicketAdjunto::DISCO),
                'nombre_original' => mb_substr($archivo->getClientOriginalName(), 0, 255),
                'mime' => $archivo->getClientMimeType(),
                'tamano' => (int) $archivo->getSize(),
            ]);
        }
    }

    /**
     * @return array<string, mixed>
     */
    private function aplicarFiltros(Builder $query, Request $request, User $user): array
    {
        // Los filtros de la tabla son multiselección: llegan como lista (o un valor suelto)
        $lista = fn (string $clave, array $validos): array => array_values(array_intersect(
            array_map('strval', (array) $request->input($clave, [])),
            $validos,
        ));

        $filtros = [
            'search' => trim((string) $request->input('search', '')),
            'estado' => $lista('estado', ['activos', ...array_column(EstadoTicket::cases(), 'value')]),
            'prioridad' => $lista('prioridad', array_column(PrioridadTicket::cases(), 'value')),
            'grupo' => $lista('grupo', array_column(GrupoTicket::cases(), 'value')),
            'vista' => in_array($request->input('vista'), ['asignados', 'sin_asignar', 'reportados', 'vencidos'], true) ? $request->input('vista') : null,
        ];

        if ($filtros['search'] !== '') {
            $termino = $filtros['search'];
            // "TK-00012", "SA-3" o "12" buscan por número
            $numero = preg_match('/^(?:(tk|sa)-?)?0*(\d+)$/i', $termino, $m) ? (int) $m[2] : null;
            $grupoBuscado = isset($m[1]) && $m[1] !== '' ? (strtolower($m[1]) === 'sa' ? GrupoTicket::Apps : GrupoTicket::Soporte) : null;

            $query->where(function (Builder $q) use ($termino, $numero, $grupoBuscado) {
                $q->whereLike('titulo', "%{$termino}%")
                    ->orWhereHas('creador', fn (Builder $c) => $c->whereLike('name', "%{$termino}%"));

                if ($numero !== null) {
                    $q->orWhere(fn (Builder $n) => $n->where('numero', $numero)
                        ->when($grupoBuscado, fn (Builder $g) => $g->where('grupo', $grupoBuscado->value)));
                }
            });
        }

        if ($filtros['estado'] !== []) {
            // "activos" es un atajo para los tres estados en atención
            $estados = in_array('activos', $filtros['estado'], true)
                ? array_unique([...array_diff($filtros['estado'], ['activos']), ...array_map(fn (EstadoTicket $e) => $e->value, EstadoTicket::activos())])
                : $filtros['estado'];
            $query->whereIn('estado', $estados);
        }

        if ($filtros['prioridad'] !== []) {
            $query->whereIn('prioridad', $filtros['prioridad']);
        }

        if ($filtros['grupo'] !== []) {
            $query->whereIn('grupo', $filtros['grupo']);
        }

        match ($filtros['vista']) {
            'asignados' => $query->where('asignado_id', $user->id),
            'sin_asignar' => $query->whereNull('asignado_id')->activos(),
            'reportados' => $query->where('creador_id', $user->id),
            'vencidos' => $query->vencidos(),
            default => null,
        };

        return $filtros;
    }

    /**
     * @return array<string, int>
     */
    private function contadores(User $user): array
    {
        $base = fn () => Ticket::query()->visiblesPara($user);

        $contadores = [
            'activos' => $base()->activos()->count(),
            'resueltos_por_confirmar' => $base()->where('creador_id', $user->id)->where('estado', EstadoTicket::Resuelto)->count(),
        ];

        if ($user->can('soporte.tickets.ver-todos')) {
            $contadores['asignados'] = $base()->activos()->where('asignado_id', $user->id)->count();
            $contadores['sin_asignar'] = $base()->activos()->whereNull('asignado_id')->count();
            $contadores['vencidos'] = $base()->vencidos()->count();
        }

        return $contadores;
    }

    /**
     * @return array<string, mixed>
     */
    private function resumen(Ticket $ticket): array
    {
        return [
            'id' => $ticket->id,
            'codigo' => $ticket->codigo,
            'titulo' => $ticket->titulo,
            'grupo' => $ticket->grupo->value,
            'estado' => $ticket->estado->value,
            'estado_etiqueta' => $ticket->estado->etiqueta(),
            'prioridad' => $ticket->prioridad->value,
            'prioridad_etiqueta' => $ticket->prioridad->etiqueta(),
            'categoria' => $ticket->categoria?->nombre,
            'categoria_icono' => $ticket->categoria?->icono,
            'creador' => $ticket->creador?->name,
            'asignado' => $ticket->asignado?->name,
            'asignado_id' => $ticket->asignado_id,
            'sede' => $ticket->sede?->nombre,
            'created_at' => $ticket->created_at?->toIso8601String(),
            'updated_at' => $ticket->updated_at?->toIso8601String(),
            'respuestas_count' => $ticket->respuestas_count ?? null,
            'sla' => $this->sla->estado($ticket)['resolucion'],
        ];
    }

    /**
     * @return array{id: int, nombre: string, mime: string|null, tamano: int, es_imagen: bool}
     */
    private function adjunto(TicketAdjunto $adjunto): array
    {
        return [
            'id' => $adjunto->id,
            'nombre' => $adjunto->nombre_original,
            'mime' => $adjunto->mime,
            'tamano' => $adjunto->tamano,
            'es_imagen' => str_starts_with((string) $adjunto->mime, 'image/'),
        ];
    }

    /**
     * Técnicos activos a quienes se les puede asignar un ticket.
     *
     * @return list<array{id: int, name: string}>
     */
    public function tecnicos(): array
    {
        return User::permission('soporte.tickets.atender')
            ->where('estado', true)
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(fn (User $u) => ['id' => $u->id, 'name' => $u->name])
            ->all();
    }

    /**
     * Equipos que el usuario tiene asignados hoy, para vincularlos al ticket.
     *
     * @return list<array{id: int, etiqueta: string, descripcion: string}>
     */
    private function equiposDe(User $user): array
    {
        if (! $user->persona_id) {
            return [];
        }

        return Asignacion::query()
            ->vigentes()
            ->porPersona($user->persona_id)
            ->with(['equipo:id,etiqueta,tipo_activo_id,modelo_id', 'equipo.tipoActivo:id,nombre', 'equipo.modelo:id,nombre,fabricante_id', 'equipo.modelo.fabricante:id,nombre'])
            ->get()
            ->pluck('equipo')
            ->filter()
            ->map(fn ($equipo) => [
                'id' => $equipo->id,
                'etiqueta' => $equipo->etiqueta,
                'descripcion' => trim(($equipo->tipoActivo?->nombre ?? '').' '.($equipo->modelo?->nombre_completo ?? '')),
            ])
            ->values()
            ->all();
    }

    /**
     * @return array{extensiones: list<string>, maxKb: int, maxArchivos: int}
     */
    private function limitesAdjuntos(): array
    {
        return [
            'extensiones' => TicketAdjunto::EXTENSIONES,
            'maxKb' => TicketAdjunto::MAX_KB,
            'maxArchivos' => TicketAdjunto::MAX_ARCHIVOS,
        ];
    }
}
