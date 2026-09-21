<?php

namespace App\Services\Actas;

use App\Models\Acta;
use App\Models\Asignacion;
use App\Models\Evidencia;
use App\Models\Firma;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class ActaService
{
    public function __construct(
        protected CodigoService $codigoService,
        protected SnapshotService $snapshotService,
        protected HashService $hashService,
    ) {}

    /**
     * Crea un acta de ENTREGA al asignar un equipo.
     * 
     * @param Asignacion $asignacion
     * @param array $checklist  Checklist de configuración
     * @param string|null $observacionesAdmin
     * @return Acta
     */
    public function crearActaEntrega(
        Asignacion $asignacion,
        array $checklist = [],
        ?string $observacionesAdmin = null
    ): Acta {
        return DB::transaction(function () use ($asignacion, $checklist, $observacionesAdmin) {
            // Validar que no exista ya un acta de entrega para esta asignación
            $existente = Acta::where('asignacion_id', $asignacion->id)
                ->where('tipo_documento', Acta::TIPO_ENTREGA)
                ->whereIn('estado_aprobacion', [Acta::ESTADO_PENDIENTE, Acta::ESTADO_APROBADO])
                ->exists();

            if ($existente) {
                throw new \Exception('Ya existe un acta de entrega activa para esta asignación.');
            }

            // Obtener empresa del beneficiario
            $empresaId = $asignacion->persona?->empresa_id;

            // Generar código correlativo
            $codigo = $this->codigoService->generar($empresaId, Acta::TIPO_ENTREGA);

            // Construir snapshot
            $snapshot = $this->snapshotService->construir($asignacion);

            // Fusionar checklist con valores por defecto
            $checklistFinal = array_merge(
                $this->snapshotService->checklistEntregaPorDefecto(),
                $checklist
            );

            // Crear el acta
            $acta = Acta::create([
                'asignacion_id'            => $asignacion->id,
                'tipo_documento'           => Acta::TIPO_ENTREGA,
                'codigo_documento'         => $codigo,
                'version'                  => 1,
                'estado_aprobacion'        => Acta::ESTADO_PENDIENTE,
                'snapshot_datos'           => $snapshot,
                'checklist_configuracion'  => $checklistFinal,
                'observaciones_admin'      => $observacionesAdmin,
                'creado_por'               => auth()->id(),
            ]);

            Log::info('Acta de entrega creada', [
                'acta_id'  => $acta->id,
                'codigo'   => $acta->codigo_documento,
                'asig_id'  => $asignacion->id,
            ]);

            return $acta;
        });
    }

    /**
     * Crea un acta de DEVOLUCIÓN al devolver un equipo.
     * 
     * @param Asignacion $asignacion
     * @param array $datos  ['motivo_devolucion' => ..., 'estado_fisico' => ..., 'accesorios' => [...]]
     * @param string|null $observacionesAdmin
     * @return Acta
     */
    public function crearActaDevolucion(
        Asignacion $asignacion,
        array $datos = [],
        ?string $observacionesAdmin = null
    ): Acta {
        return DB::transaction(function () use ($asignacion, $datos, $observacionesAdmin) {
            // Validar que no exista ya un acta de devolución activa
            $existente = Acta::where('asignacion_id', $asignacion->id)
                ->where('tipo_documento', Acta::TIPO_DEVOLUCION)
                ->whereIn('estado_aprobacion', [Acta::ESTADO_PENDIENTE, Acta::ESTADO_APROBADO])
                ->exists();

            if ($existente) {
                throw new \Exception('Ya existe un acta de devolución activa para esta asignación.');
            }

            $empresaId = $asignacion->persona?->empresa_id;
            $codigo = $this->codigoService->generar($empresaId, Acta::TIPO_DEVOLUCION);
            $snapshot = $this->snapshotService->construir($asignacion);

            $acta = Acta::create([
                'asignacion_id'          => $asignacion->id,
                'tipo_documento'         => Acta::TIPO_DEVOLUCION,
                'codigo_documento'       => $codigo,
                'version'                => 1,
                'estado_aprobacion'      => Acta::ESTADO_PENDIENTE,
                'snapshot_datos'         => $snapshot,
                'motivo_devolucion'      => $datos['motivo_devolucion'] ?? null,
                'estado_fisico_equipo'   => $datos['estado_fisico'] ?? null,
                'accesorios_devueltos'   => $datos['accesorios'] ?? [],
                'observaciones_admin'    => $observacionesAdmin,
                'creado_por'             => auth()->id(),
            ]);

            Log::info('Acta de devolución creada', [
                'acta_id' => $acta->id,
                'codigo'  => $acta->codigo_documento,
                'asig_id' => $asignacion->id,
            ]);

            return $acta;
        });
    }

    /**
     * Aprueba un acta. Genera el hash y la firma del usuario.
     * 
     * @param Acta $acta
     * @param int $firmantePersonaId  ID de la persona que firma
     * @param string $rutaFirma       Ruta de la imagen de la firma
     * @param string|null $observacionesUsuario
     * @return Acta
     */
    public function aprobar(
        Acta $acta,
        int $firmantePersonaId,
        string $rutaFirma,
        ?string $observacionesUsuario = null
    ): Acta {
        return DB::transaction(function () use ($acta, $firmantePersonaId, $rutaFirma, $observacionesUsuario) {
            if (!$acta->estaPendiente()) {
                throw new \Exception('Solo se pueden aprobar actas en estado PENDIENTE.');
            }

            $userId = auth()->id();

            // 1. Actualizar el acta
            $acta->update([
                'estado_aprobacion'      => Acta::ESTADO_APROBADO,
                'observaciones_usuario'  => $observacionesUsuario,
                'aprobado_por'           => $userId,
                'fecha_aprobacion'       => now(),
                'actualizado_por'        => $userId,
            ]);

            // 2. Crear la firma
            $tipoFirma = $acta->esEntrega() ? Firma::TIPO_ENTREGA : Firma::TIPO_DEVOLUCION;

            Firma::create([
                'acta_id'              => $acta->id,
                'firmante_persona_id'  => $firmantePersonaId,
                'tipo_firma'           => $tipoFirma,
                'ruta_imagen_firma'    => $rutaFirma,
                'ip_origen'            => request()->ip(),
                'user_agent'           => request()->userAgent(),
                'firmado_en'           => now(),
                'creado_por'           => $userId,
            ]);

            // 3. Refrescar para que las firmas estén cargadas
            $acta->refresh();
            $acta->load(['firmas', 'evidencias']);

            // 4. Generar el hash del documento
            $hash = $this->hashService->generar($acta);

            $acta->update([
                'hash_documento' => $hash,
            ]);

            Log::info('Acta aprobada', [
                'acta_id'  => $acta->id,
                'codigo'   => $acta->codigo_documento,
                'hash'     => $hash,
                'user_id'  => $userId,
            ]);

            return $acta->fresh();
        });
    }

    /**
     * Rechaza un acta. El equipo NO se libera, solo se marca el acta.
     * 
     * @param Acta $acta
     * @param string $motivo
     * @return Acta
     */
    public function rechazar(Acta $acta, string $motivo): Acta
    {
        return DB::transaction(function () use ($acta, $motivo) {
            if (!$acta->estaPendiente()) {
                throw new \Exception('Solo se pueden rechazar actas en estado PENDIENTE.');
            }

            $userId = auth()->id();

            $acta->update([
                'estado_aprobacion' => Acta::ESTADO_RECHAZADO,
                'motivo_rechazo'    => $motivo,
                'rechazado_por'     => $userId,
                'fecha_rechazo'     => now(),
                'actualizado_por'   => $userId,
            ]);

            Log::warning('Acta rechazada', [
                'acta_id' => $acta->id,
                'codigo'  => $acta->codigo_documento,
                'motivo'  => $motivo,
                'user_id' => $userId,
            ]);

            return $acta->fresh();
        });
    }

    /**
     * Regenera un acta rechazada como una nueva versión.
     * 
     * @param Acta $actaRechazada
     * @param array $cambios  Datos a corregir
     * @return Acta  La nueva acta
     */
    public function regenerar(Acta $actaRechazada, array $cambios = []): Acta
    {
        if (!$actaRechazada->estaRechazada()) {
            throw new \Exception('Solo se pueden regenerar actas rechazadas.');
        }

        return DB::transaction(function () use ($actaRechazada, $cambios) {
            $asignacion = $actaRechazada->asignacion;

            // Crear nueva acta según el tipo
            if ($actaRechazada->esEntrega()) {
                $nuevaActa = $this->crearActaEntrega(
                    $asignacion,
                    $cambios['checklist'] ?? $actaRechazada->checklist_configuracion ?? [],
                    $cambios['observaciones_admin'] ?? $actaRechazada->observaciones_admin
                );
            } else {
                $nuevaActa = $this->crearActaDevolucion(
                    $asignacion,
                    [
                        'motivo_devolucion' => $cambios['motivo_devolucion'] ?? $actaRechazada->motivo_devolucion,
                        'estado_fisico'     => $cambios['estado_fisico'] ?? $actaRechazada->estado_fisico_equipo,
                        'accesorios'        => $cambios['accesorios'] ?? $actaRechazada->accesorios_devueltos,
                    ],
                    $cambios['observaciones_admin'] ?? $actaRechazada->observaciones_admin
                );
            }

            // Vincular con la anterior y bumpear versión
            $nuevaActa->update([
                'acta_anterior_id' => $actaRechazada->id,
                'version'          => $actaRechazada->version + 1,
            ]);

            Log::info('Acta regenerada', [
                'acta_anterior' => $actaRechazada->id,
                'acta_nueva'    => $nuevaActa->id,
                'version'       => $nuevaActa->version,
            ]);

            return $nuevaActa->fresh();
        });
    }
}