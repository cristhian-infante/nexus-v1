<?php

namespace App\Services\Inventario\Asignacion;

use App\Models\Asignacion;
use App\Models\Equipo;
use App\Models\Evidencia;
use App\Models\Persona;
use App\Models\Solicitud;
use App\Services\Actas\ActaService;
use App\Services\Solicitudes\SolicitudService;
use Carbon\Carbon;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class AsignacionService
{
    public function __construct(
        protected ActaService $actaService,
    ) {}

    // =========================================================
    //  LECTURA
    // =========================================================

    public function listar(array $filters = [])
    {
        $query = Asignacion::with(['equipo', 'persona', 'creador'])
            ->orderBy('fecha_asignacion', 'desc');

        if (! empty($filters['search'])) {
            $search = $filters['search'];
            $query->where(function ($q) use ($search) {
                $q->whereHas('equipo', fn ($q) => $q->where('etiqueta', 'ILIKE', "%{$search}%"))
                    ->orWhereHas('persona', fn ($q) => $q
                        ->where('nombres', 'ILIKE', "%{$search}%")
                        ->orWhere('apellidos', 'ILIKE', "%{$search}%")
                        ->orWhere('numero_documento', 'ILIKE', "%{$search}%"));
            });
        }

        return $query->paginate(10)->withQueryString();
    }

    public function listarEliminadas(array $filters = [])
    {
        $query = Asignacion::onlyTrashed()
            ->with(['equipo', 'persona', 'eliminador'])
            ->orderBy('deleted_at', 'desc');

        if (! empty($filters['search'])) {
            $search = $filters['search'];
            $query->where(function ($q) use ($search) {
                $q->whereHas('equipo', fn ($q) => $q->where('etiqueta', 'ILIKE', "%{$search}%"))
                    ->orWhereHas('persona', fn ($q) => $q
                        ->where('nombres', 'ILIKE', "%{$search}%")
                        ->orWhere('apellidos', 'ILIKE', "%{$search}%"));
            });
        }

        return $query->paginate(10)->withQueryString();
    }

    public function datosParaFormulario(): array
    {
        $equipos = Equipo::with(['tipoActivo', 'fabricante', 'modelo'])
            ->whereDoesntHave('asignacionActual')
            ->orderBy('etiqueta')
            ->get(['id', 'etiqueta', 'estado', 'tipo_activo_id', 'fabricante_id', 'modelo_id']);

        $personas = Persona::activos()
            ->with(['empresa', 'cargo'])
            ->orderBy('apellidos')
            ->get([
                'id',
                'nombres',
                'apellidos',
                'correo',
                'numero_documento',
                'tipo_documento',
                'empresa_id',
                'sede_id',
                'cargo_id',
            ]);

        return [
            'equipos' => $equipos,
            'personas' => $personas,
        ];
    }

    // =========================================================
    //  ASIGNAR (con acta automática)
    // =========================================================

    public function asignarEquipo(array $datos, array $files = [], array $checklist = []): Asignacion
    {
        // Validar negocio
        $equipo = $this->validarEquipo($datos['equipo_id']);
        $persona = $this->validarPersona($datos['persona_id']);

        $confirmarDoble = ! empty($datos['confirmar_doble_asignacion']);

        // Lock contra concurrencia
        $lock = Cache::lock("asignar-equipo:persona:{$persona->id}", 10);

        if (! $lock->get()) {
            throw ValidationException::withMessages([
                'general' => 'Ya hay una asignación en proceso para esta persona. Intenta de nuevo en unos segundos.',
            ]);
        }

        try {
            // =====================================================
            //  Verificar asignación activa
            //  ✅ withTrashed() para incluir equipos eliminados
            // =====================================================
            // Solo cuenta un equipo del MISMO tipo: tener laptop no impide recibir un celular
            $asignacionActiva = Asignacion::activaDelMismoTipo($persona->id, $equipo->tipo_activo_id)
                ->with([
                    'equipo' => fn ($q) => $q->withTrashed(),
                    'equipo.tipoActivo',
                    'equipo.fabricante',
                    'equipo.modelo',
                ])
                ->first();

            if ($asignacionActiva && ! $confirmarDoble) {
                $equipoActivo = $asignacionActiva->equipo;

                // ✅ Construir payload y SERIALIZARLO con json_encode ANTES
                //    de pasarlo a withMessages (Laravel no acepta arrays anidados)
                $payload = json_encode([
                    'id' => $asignacionActiva->id,
                    'equipo_etiqueta' => $equipoActivo?->etiqueta ?? 'Sin etiqueta',
                    'equipo_nombre' => $this->nombreEquipo($equipoActivo),
                    'tipo_activo' => $equipoActivo?->tipoActivo?->nombre,
                    'fabricante' => $equipoActivo?->fabricante?->nombre,
                    'modelo' => $equipoActivo?->modelo?->nombre,
                    'fecha_asignacion' => $asignacionActiva->fecha_asignacion
                        ? Carbon::parse($asignacionActiva->fecha_asignacion)->format('d/m/Y')
                        : 'Sin fecha',
                ]);

                throw ValidationException::withMessages([
                    'tiene_asignacion_activa' => 'La persona ya tiene asignado un equipo del mismo tipo.',
                    'asignacion_activa' => $payload,
                ]);
            }

            return DB::transaction(function () use ($datos, $files, $checklist, $equipo, $persona) {
                $asignacion = Asignacion::create([
                    'equipo_id' => $equipo->id,
                    'persona_id' => $persona->id,
                    'fecha_asignacion' => $datos['fecha_asignacion'],
                    'fecha_devolucion' => null,
                    'fecha_devolucion_estimada' => $datos['fecha_devolucion_estimada'] ?? null,
                    'motivo_asignacion' => $datos['tipo_asignacion'] ?? 'ASIGNACION_DIRECTA',
                    'observaciones' => $datos['observaciones'] ?? null,
                    'precio_reposicion' => $datos['precio_reposicion'] ?? null,
                    'moneda_reposicion' => $datos['moneda_reposicion'] ?? 'PEN',
                    'entregado_por' => auth()->id(),
                    'recibido_por' => null,
                    'tipo_asignacion' => $datos['tipo_asignacion'] ?? 'ASIGNACION_DIRECTA',
                    'creado_por' => auth()->id(),
                    'actualizado_por' => auth()->id(),
                ]);

                // Actualizar equipo
                $datosEquipo = [
                    'nombre_pc' => $datos['nombre_pc'] ?? null,
                    'nombre_usuario_pc' => $datos['nombre_usuario_pc'] ?? null,
                    'estado' => 'ASIGNADO',
                    'actualizado_por' => auth()->id(),
                ];

                if ($persona->sede_id) {
                    $datosEquipo['sede_id'] = $persona->sede_id;
                }

                $equipo->update($datosEquipo);

                $this->vincularASolicitudPendiente($asignacion, $persona);

                // Crear acta automáticamente
                $acta = $this->actaService->crearActaEntrega(
                    $asignacion,
                    $checklist,
                    $datos['observaciones'] ?? null
                );

                // Guardar evidencias
                $this->guardarEvidencias(
                    $equipo,
                    $asignacion,
                    $acta,
                    $files['evidencias'] ?? [],
                    $files['categorias'] ?? [],
                    $files['notas'] ?? [],
                    'ENTREGA'
                );

                return $asignacion;
            });

        } catch (ValidationException $e) {
            throw $e;
        } catch (\Throwable $e) {
            Log::error('Error al asignar equipo', [
                'equipo_id' => $datos['equipo_id'] ?? null,
                'persona_id' => $datos['persona_id'] ?? null,
                'error' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
            ]);

            throw ValidationException::withMessages([
                'general' => 'Ocurrió un error al guardar la asignación. Contacta al administrador.',
            ]);
        } finally {
            $lock->release();
        }
    }

    // =========================================================
    //  DEVOLVER
    // =========================================================

    public function devolver(Asignacion $asignacion, array $datos, array $files = []): void
    {
        if ($asignacion->fecha_devolucion) {
            throw ValidationException::withMessages([
                'error' => 'Esta asignación ya fue devuelta.',
            ]);
        }

        DB::transaction(function () use ($asignacion, $datos, $files) {
            $asignacion->update([
                'fecha_devolucion' => $datos['fecha_devolucion'] ?? now(),
                'motivo_devolucion' => $datos['motivo_devolucion'] ?? 'Devolución de equipo',
                'observaciones' => $datos['notas'] ?? $asignacion->observaciones,
                'recibido_por' => auth()->id(),
                'actualizado_por' => auth()->id(),
            ]);

            // Acta de devolución
            $acta = $this->actaService->crearActaDevolucion(
                $asignacion,
                [
                    'motivo_devolucion' => $datos['motivo_devolucion'] ?? null,
                    'estado_fisico' => $datos['estado_fisico'] ?? null,
                    'accesorios' => $datos['accesorios'] ?? [],
                    ...$this->datosAveria($datos),
                ],
                $datos['notas'] ?? null
            );

            // Guardar evidencias
            $this->guardarEvidencias(
                $asignacion->equipo,
                $asignacion,
                $acta,
                $files['evidencias'] ?? [],
                $files['categorias'] ?? [],
                $files['notas'] ?? [],
                'DEVOLUCION'
            );

            // =========================================================
            //  Determinar el nuevo estado del equipo según el motivo
            // =========================================================
            $motivo = $datos['motivo_devolucion'] ?? 'OTRO';

            // Avería → el equipo queda INOPERATIVO (roto, requiere revisión)
            $nuevoEstado = $motivo === 'AVERIA'
                ? 'INOPERATIVO'
                : 'DISPONIBLE';

            // Liberar equipo con el nuevo estado
            $asignacion->equipo->update([
                'estado' => $nuevoEstado,
                'actualizado_por' => auth()->id(),
            ]);

        });
    }

    // =========================================================
    //  ELIMINAR / RESTAURAR
    // =========================================================

    public function eliminar(Asignacion $asignacion, int $usuarioId): void
    {
        if (! $asignacion->fecha_devolucion) {
            throw ValidationException::withMessages([
                'error' => 'No puedes eliminar una asignación vigente. Primero registra la devolución.',
            ]);
        }

        $asignacion->update(['eliminado_por' => $usuarioId]);
        $asignacion->delete();
    }

    public function restaurar(Asignacion $asignacion): void
    {
        $asignacion->restore();
        $asignacion->update(['eliminado_por' => null]);
    }

    public function eliminarDefinitivo(Asignacion $asignacion): void
    {
        foreach ($asignacion->evidencias as $evidencia) {
            if ($evidencia->ruta_archivo) {
                Storage::disk($evidencia->disco ?? 'uploads')->delete($evidencia->ruta_archivo);
            }
            $evidencia->delete();
        }

        $asignacion->forceDelete();
    }

    // =========================================================
    //  HELPERS PRIVADOS
    // =========================================================

    /**
     * Si la persona tiene UNA solicitud de equipos aprobada o en atención, la asignación queda
     * vinculada a ella: así la solicitud muestra con qué equipos se atendió. Con varias no se
     * adivina: TI la vincula a mano desde la solicitud.
     */
    private function vincularASolicitudPendiente(Asignacion $asignacion, Persona $persona): void
    {
        $pendientes = Solicitud::deEquiposPendientesPara($persona)->limit(2)->get();

        if ($pendientes->count() === 1 && auth()->user()) {
            app(SolicitudService::class)->vincularAsignacion($pendientes->first(), $asignacion->load('equipo'), auth()->user());
        }
    }

    /**
     * Causa y costo de una avería. Fuera de una avería no se guardan, y el costo solo si la
     * causa fue el usuario (aunque el formulario haya enviado algo).
     *
     * @return array{causa_averia: string|null, costo_reparacion: float|null, moneda_reparacion: string|null}
     */
    private function datosAveria(array $datos): array
    {
        $esAveria = ($datos['motivo_devolucion'] ?? null) === 'AVERIA';
        $causa = $esAveria ? ($datos['causa_averia'] ?? null) : null;
        $cobra = $causa === 'ERROR_USUARIO';

        return [
            'causa_averia' => $causa,
            'costo_reparacion' => $cobra ? (float) $datos['costo_reparacion'] : null,
            'moneda_reparacion' => $cobra ? ($datos['moneda_reparacion'] ?? 'PEN') : null,
        ];
    }

    private function validarEquipo(int $equipoId): Equipo
    {
        $equipo = Equipo::find($equipoId);

        if (! $equipo) {
            throw ValidationException::withMessages([
                'equipo_id' => 'El equipo no existe.',
            ]);
        }

        // Reservado por una venta en curso: ya tiene comprador
        if ($equipo->asignacionActual()->where('tipo_asignacion', 'VENTA')->exists()) {
            throw ValidationException::withMessages([
                'equipo_id' => 'El equipo está reservado por una venta pendiente de firma: anúlala desde el acta si no se concretará.',
            ]);
        }

        if (! in_array($equipo->estado, Equipo::ESTADOS_ASIGNABLES, true)) {
            throw ValidationException::withMessages([
                'equipo_id' => "El equipo no se puede asignar: está {$equipo->estado}. Solo se asignan equipos disponibles o reservados.",
            ]);
        }

        return $equipo;
    }

    private function validarPersona(int $personaId): Persona
    {
        $persona = Persona::find($personaId);

        if (! $persona) {
            throw ValidationException::withMessages([
                'persona_id' => 'La persona no existe.',
            ]);
        }

        if (! $persona->estado) {
            throw ValidationException::withMessages([
                'persona_id' => 'La persona no está activa.',
            ]);
        }

        return $persona;
    }

    /**
     * Construye un nombre legible para el equipo.
     * Ej: "Lenovo ThinkPad T14 (Laptop)"
     */
    private function nombreEquipo(?Equipo $equipo): string
    {
        if (! $equipo) {
            return 'Equipo no disponible';
        }

        $partes = array_filter([
            $equipo->fabricante?->nombre,
            $equipo->modelo?->nombre,
        ]);

        if (! empty($partes)) {
            $nombre = implode(' ', $partes);
        } elseif ($equipo->etiqueta) {
            $nombre = $equipo->etiqueta;
        } else {
            $nombre = 'Equipo sin identificar';
        }

        if ($equipo->tipoActivo?->nombre) {
            $nombre .= " ({$equipo->tipoActivo->nombre})";
        }

        return $nombre;
    }

    private function guardarEvidencias(
        Equipo $equipo,
        Asignacion $asignacion,
        $acta,
        array $archivos,
        array $categorias,
        array $notas,
        string $tipoEvento
    ): void {
        if (empty($archivos)) {
            return;
        }

        $year = date('Y');

        foreach ($archivos as $index => $archivo) {
            if (! $archivo instanceof UploadedFile) {
                continue;
            }

            $categoria = $categorias[$index] ?? 'OTRO';
            $nota = $notas[$index] ?? null;

            $filename = $equipo->etiqueta."_{$tipoEvento}_".Str::uuid().'.'.$archivo->getClientOriginalExtension();
            $path = "evidencias/equipos/{$year}/{$equipo->etiqueta}/{$tipoEvento}/{$filename}";

            Storage::disk('uploads')->put($path, file_get_contents($archivo));

            Evidencia::create([
                'equipo_id' => $equipo->id,
                'asignacion_id' => $asignacion->id,
                'acta_id' => $acta->id,
                'solicitud_id' => null,
                'tipo_evento' => $tipoEvento,
                'categoria' => $categoria,
                'disco' => 'uploads',
                'ruta_archivo' => $path,
                'nombre_original' => $archivo->getClientOriginalName(),
                'mime_type' => $archivo->getMimeType(),
                'tamano_bytes' => $archivo->getSize(),
                'hash_sha256' => hash_file('sha256', $archivo->getRealPath()),
                'notas' => $nota,
                'creado_por' => auth()->id(),
                'actualizado_por' => auth()->id(),
            ]);
        }
    }
}
