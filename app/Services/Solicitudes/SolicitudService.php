<?php

namespace App\Services\Solicitudes;

use App\Enums\EstadoSolicitud;
use App\Models\Area;
use App\Models\Asignacion;
use App\Models\Solicitud;
use App\Models\SolicitudEquipo;
use App\Models\SolicitudIa;
use App\Models\User;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

/**
 * Recorrido de una solicitud de accesos y equipos:
 *
 *   pend_jefe ──► pend_gerencia ──► aprobada ──► en_atencion ──► completada
 *        └────────────┴──► rechazada          (cancelada: la retira quien la pidió)
 *
 * Los aprobadores se copian del área al crear (si mañana cambia el jefe del área, las solicitudes
 * ya enviadas siguen con quien estaba). Se salta un nivel cuando no hay a quién preguntarle:
 * - Sin jefe, o el jefe es el mismo gerente, o quien pide es el jefe → va directo al gerente.
 * - Quien pide es el gerente del área → nace aprobada (autoaprobada) y pasa a TI.
 */
class SolicitudService
{
    private const REINTENTOS_NUMERO = 5;

    public function __construct(
        protected SolicitudNotificador $notificador,
    ) {}

    /**
     * @param  array<string, mixed>  $datos  Validado por StoreSolicitudRequest
     */
    public function crear(array $datos, User $user): Solicitud
    {
        $area = $this->areaDeLaSolicitud($datos, $user);

        if (! $area->gerente_id) {
            throw ValidationException::withMessages([
                'area_id' => "El área {$area->nombre} no tiene gerente aprobador. Pide a TI que la configure.",
            ]);
        }

        [$estado, $jefeId, $autoaprobada] = $this->recorrido($area, $user);

        // Para uno mismo, los datos de la persona salen de su ficha: no se pueden cambiar al pedir
        if ($datos['para_quien'] === 'para_mi') {
            $datos = [...$datos, ...$this->datosDePersona($user)];
        }

        for ($intento = 1; ; $intento++) {
            try {
                $solicitud = DB::transaction(function () use ($datos, $user, $area, $estado, $jefeId, $autoaprobada) {
                    $solicitud = Solicitud::create([
                        'numero' => ((int) Solicitud::lockForUpdate()->orderByDesc('numero')->value('numero')) + 1,
                        'solicitante_id' => $user->id,
                        'para_quien' => $datos['para_quien'],
                        'persona_nombre' => $datos['para_quien'] === 'para_mi' ? $user->name : $datos['persona_nombre'],
                        'fecha_ingreso' => $datos['fecha_ingreso'] ?? null,
                        'documento' => $datos['documento'] ?? null,
                        'cargo' => $datos['cargo'] ?? null,
                        'empresa_id' => $datos['empresa_id'] ?? null,
                        'area_id' => $area->id,
                        'sede_id' => $datos['sede_id'] ?? null,
                        'supervisor' => $datos['supervisor'] ?? null,
                        'contacto' => $datos['contacto'] ?? null,
                        'canal_notificacion' => $datos['canal_notificacion'],
                        'estado' => $estado,
                        'jefe_id' => $jefeId,
                        'gerente_id' => $area->gerente_id,
                        'autoaprobada' => $autoaprobada,
                        'aprobada_gerente_at' => $autoaprobada ? now() : null,
                    ]);

                    $this->guardarBloques($solicitud, $datos);
                    $this->registrar($solicitud, $user, 'creada', $autoaprobada ? 'La pidió el gerente del área: queda aprobada.' : null);

                    return $solicitud;
                });
                break;
            } catch (UniqueConstraintViolationException $e) {
                if ($intento >= self::REINTENTOS_NUMERO) {
                    throw $e;
                }
            }
        }

        $this->notificador->creada($solicitud);

        return $solicitud;
    }

    /** El aprobador de turno aprueba: del jefe pasa al gerente; del gerente, a TI. */
    public function aprobar(Solicitud $solicitud, User $user, ?string $comentario = null): Solicitud
    {
        DB::transaction(function () use ($solicitud, $user, $comentario) {
            if ($solicitud->estado === EstadoSolicitud::PendJefe) {
                $solicitud->aprobada_jefe_at = now();
                // Si el gerente es la misma persona, no se le pregunta dos veces
                $solicitud->estado = $solicitud->gerente_id === $user->id ? EstadoSolicitud::Aprobada : EstadoSolicitud::PendGerencia;
                if ($solicitud->estado === EstadoSolicitud::Aprobada) {
                    $solicitud->aprobada_gerente_at = now();
                }
                $this->registrar($solicitud, $user, 'aprobada_jefe', $comentario);
            } else {
                $solicitud->aprobada_gerente_at = now();
                $solicitud->estado = EstadoSolicitud::Aprobada;
                $this->registrar($solicitud, $user, 'aprobada_gerente', $comentario);
            }

            $solicitud->save();
        });

        $this->notificador->aprobada($solicitud, $user);

        return $solicitud;
    }

    public function rechazar(Solicitud $solicitud, User $user, string $motivo): Solicitud
    {
        DB::transaction(function () use ($solicitud, $user, $motivo) {
            $solicitud->update([
                'estado' => EstadoSolicitud::Rechazada,
                'rechazada_por' => $user->id,
                'motivo_rechazo' => $motivo,
            ]);
            $this->registrar($solicitud, $user, 'rechazada', $motivo);
        });

        $this->notificador->rechazada($solicitud, $user);

        return $solicitud;
    }

    public function cancelar(Solicitud $solicitud, User $user): Solicitud
    {
        $solicitud->update(['estado' => EstadoSolicitud::Cancelada]);
        $this->registrar($solicitud, $user, 'cancelada');

        return $solicitud;
    }

    /** TI la toma (o la reasigna a otro técnico) y pasa a atención. */
    public function tomar(Solicitud $solicitud, User $user, ?User $tecnico = null): Solicitud
    {
        $tecnico ??= $user;

        DB::transaction(function () use ($solicitud, $user, $tecnico) {
            $solicitud->update([
                'estado' => EstadoSolicitud::EnAtencion,
                'atendido_por' => $tecnico->id,
                'en_atencion_at' => $solicitud->en_atencion_at ?? now(),
            ]);
            $this->registrar($solicitud, $user, 'en_atencion', $tecnico->id === $user->id ? null : "Asignada a {$tecnico->name}");
        });

        $this->notificador->enAtencion($solicitud, $user, $tecnico);

        return $solicitud;
    }

    public function completar(Solicitud $solicitud, User $user, ?string $notas): Solicitud
    {
        // Si pidió equipos, la solicitud tiene que decir con cuáles se atendió
        if ($solicitud->equipo?->pideEquiposFisicos() && $solicitud->asignaciones()->doesntExist()) {
            throw ValidationException::withMessages([
                'equipos' => 'Registra qué equipos se entregaron antes de completar: asígnalos desde Inventario o vincula una asignación de la persona.',
            ]);
        }

        DB::transaction(function () use ($solicitud, $user, $notas) {
            $solicitud->update([
                'estado' => EstadoSolicitud::Completada,
                'atendido_por' => $solicitud->atendido_por ?? $user->id,
                'en_atencion_at' => $solicitud->en_atencion_at ?? now(),
                'completada_at' => now(),
                'notas_atencion' => $notas,
            ]);
            $this->registrar($solicitud, $user, 'completada', $notas);
        });

        $this->notificador->completada($solicitud, $user);

        return $solicitud;
    }

    /**
     * Vincula (o desvincula) una asignación de equipo a la solicitud: así se sabe qué equipo se
     * entregó por ella y se llega a su acta.
     */
    public function vincularAsignacion(Solicitud $solicitud, Asignacion $asignacion, User $user, bool $vincular = true): void
    {
        $asignacion->update(['solicitud_id' => $vincular ? $solicitud->id : null]);
        $etiqueta = $asignacion->equipo?->etiqueta ?? "#{$asignacion->id}";
        $this->registrar($solicitud, $user, $vincular ? 'asignacion_vinculada' : 'asignacion_desvinculada', "Equipo {$etiqueta}");
    }

    // =========================================================

    /**
     * DNI, cargo, empresa y sede de quien pide (su ficha de persona) y su jefe inmediato (del AD).
     *
     * @return array{documento: string|null, cargo: string|null, empresa_id: int|null, sede_id: int|null, supervisor: string|null}
     */
    private function datosDePersona(User $user): array
    {
        $persona = $user->persona?->loadMissing('cargo:id,nombre');

        return [
            'documento' => $persona?->numero_documento,
            'cargo' => $persona?->cargo?->nombre,
            'empresa_id' => $persona?->empresa_id,
            'sede_id' => $persona?->sede_id,
            'supervisor' => $user->jefe_ad_nombre,
        ];
    }

    /**
     * Área que decide quién aprueba. Para uno mismo sale del departamento del AD, como en el
     * helpdesk; solo si no coincide con ningún área configurada se acepta la que eligió la persona.
     *
     * @param  array<string, mixed>  $datos
     */
    private function areaDeLaSolicitud(array $datos, User $user): Area
    {
        $area = $datos['para_quien'] === 'para_mi' ? Area::porNombreAproximado($user->area_ad) : null;
        $area ??= ! empty($datos['area_id']) ? Area::find($datos['area_id']) : null;

        if (! $area) {
            throw ValidationException::withMessages([
                'area_id' => $user->area_ad
                    ? "Tu departamento en el AD ({$user->area_ad}) no coincide con ningún área de Nexus. Elige tu área."
                    : 'No encontramos tu área en el AD. Elige tu área.',
            ]);
        }

        return $area->loadMissing(['jefe', 'gerente']);
    }

    /**
     * Estado inicial, jefe que aprueba y si nace aprobada.
     *
     * @return array{0: EstadoSolicitud, 1: int|null, 2: bool}
     */
    private function recorrido(Area $area, User $user): array
    {
        if ($area->gerente_id === $user->id) {
            return [EstadoSolicitud::Aprobada, null, true];
        }

        $sinJefe = ! $area->jefe_id || $area->jefe_id === $area->gerente_id || $area->jefe_id === $user->id;

        return $sinJefe
            ? [EstadoSolicitud::PendGerencia, null, false]
            : [EstadoSolicitud::PendJefe, $area->jefe_id, false];
    }

    /**
     * @param  array<string, mixed>  $datos
     */
    private function guardarBloques(Solicitud $solicitud, array $datos): void
    {
        if (! empty($datos['correo'])) {
            $solicitud->correo()->create([
                'tipo' => $datos['correo']['tipo'],
                'licencias' => array_values($datos['correo']['licencias'] ?? []),
                'detalle' => $datos['correo']['detalle'] ?? null,
            ]);
        }

        if (! empty($datos['siga'])) {
            $siga = $solicitud->siga()->create(['detalle' => $datos['siga']['detalle'] ?? null]);
            $siga->empresas()->sync($datos['siga']['empresas'] ?? []);
            foreach ($datos['siga']['accesos'] ?? [] as $acceso) {
                $siga->accesos()->create(['modulo_siga_id' => $acceso['modulo_siga_id'], 'permiso' => $acceso['permiso']]);
            }
        }

        if (! empty($datos['sap'])) {
            $sap = $solicitud->sap()->create(['modo' => $datos['sap']['modo'], 'detalle' => $datos['sap']['detalle'] ?? null]);
            $sap->empresas()->sync($datos['sap']['empresas'] ?? []);
        }

        if (! empty($datos['ia'])) {
            $solicitud->ia()->create([
                ...array_fill_keys(array_keys(SolicitudIa::HERRAMIENTAS), false),
                ...array_intersect_key($datos['ia'], SolicitudIa::HERRAMIENTAS),
                'detalle' => $datos['ia']['detalle'] ?? null,
            ]);
        }

        if (! empty($datos['equipo'])) {
            $solicitud->equipo()->create([
                ...array_fill_keys(array_keys(SolicitudEquipo::EQUIPOS), false),
                ...array_intersect_key($datos['equipo'], SolicitudEquipo::EQUIPOS),
                'telefonia' => $datos['equipo']['telefonia'] ?? 'ninguna',
                'detalle' => $datos['equipo']['detalle'] ?? null,
            ]);
        }
    }

    private function registrar(Solicitud $solicitud, ?User $user, string $accion, ?string $detalle = null): void
    {
        $solicitud->historial()->create([
            'usuario_id' => $user?->id,
            'accion' => $accion,
            'detalle' => $detalle,
        ]);
    }
}
