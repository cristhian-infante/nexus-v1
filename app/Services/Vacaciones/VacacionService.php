<?php

namespace App\Services\Vacaciones;

use App\Enums\EstadoVacacion;
use App\Models\User;
use App\Models\Vacacion;
use App\Notifications\VacacionNotificacion;
use Carbon\CarbonImmutable;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

/**
 * Recorrido de las vacaciones (ver EstadoVacacion). Cada paso avisa a quien le toca seguir.
 */
class VacacionService
{
    public function __construct(private FirmaFormatoVacaciones $firma) {}

    /**
     * Registra las vacaciones de un colaborador y le pide su formato.
     *
     * @param  array{user_id: int, fecha_inicio: string, fecha_fin: string, observaciones?: ?string}  $datos
     */
    public function registrar(array $datos, User $creador): Vacacion
    {
        [$inicio, $fin] = $this->fechas($datos);
        $this->validarSinCruce((int) $datos['user_id'], $inicio, $fin);

        $vacacion = Vacacion::create([
            'codigo' => Vacacion::codigoPara($inicio),
            'user_id' => $datos['user_id'],
            'fecha_inicio' => $inicio,
            'fecha_fin' => $fin,
            'dias' => Vacacion::diasEntre($inicio, $fin),
            'estado' => EstadoVacacion::Creado,
            'observaciones' => $datos['observaciones'] ?? null,
            'creado_por' => $creador->id,
        ]);

        $vacacion->colaborador->notify(new VacacionNotificacion($vacacion, 'cargar_formato', $creador->name));

        return $vacacion;
    }

    /**
     * Cambia las fechas u observaciones mientras no empiecen.
     *
     * @param  array{fecha_inicio: string, fecha_fin: string, observaciones?: ?string}  $datos
     */
    public function actualizar(Vacacion $vacacion, array $datos, User $usuario): Vacacion
    {
        $this->exigirEstado($vacacion, $vacacion->estado->esAnulable(), 'Solo se cambian las vacaciones que aún no empiezan.');

        [$inicio, $fin] = $this->fechas($datos);
        $this->validarSinCruce($vacacion->user_id, $inicio, $fin, $vacacion->id);

        $vacacion->update([
            'codigo' => Vacacion::codigoPara($inicio),
            'fecha_inicio' => $inicio,
            'fecha_fin' => $fin,
            'dias' => Vacacion::diasEntre($inicio, $fin),
            'observaciones' => $datos['observaciones'] ?? null,
            'actualizado_por' => $usuario->id,
        ]);

        return $this->actualizarPorFecha($vacacion);
    }

    /** El colaborador sube (o vuelve a subir) su formato: queda por revisar. */
    public function subirFormato(Vacacion $vacacion, UploadedFile $archivo, User $usuario): Vacacion
    {
        $this->exigirEstado($vacacion, $vacacion->estado->aceptaFormato(), 'Este formato ya fue revisado.');

        $ruta = $archivo->storeAs(
            "vacaciones/{$vacacion->id}",
            'formato_'.now()->format('YmdHis').'.'.($archivo->guessExtension() === 'xls' ? 'xls' : 'xlsx'),
            Vacacion::DISCO,
        );

        $vacacion->update([
            'formato_ruta' => $ruta,
            'formato_nombre' => $archivo->getClientOriginalName(),
            'formato_subido_at' => now(),
            'estado' => EstadoVacacion::PorRevisar,
            'motivo' => null,
            'actualizado_por' => $usuario->id,
        ]);

        $vacacion->creador?->notify(new VacacionNotificacion($vacacion, 'formato_subido', $usuario->name));

        return $vacacion;
    }

    /**
     * Aprueba el formato: con el Excel firmado que sube quien revisa o, si no sube uno,
     * pegando su firma registrada en el formato del colaborador.
     */
    public function aprobar(Vacacion $vacacion, User $firmante, ?UploadedFile $firmado = null): Vacacion
    {
        $this->exigirEstado($vacacion, $vacacion->estado === EstadoVacacion::PorRevisar, 'Solo se aprueba un formato por revisar.');

        $ruta = $firmado
            ? $firmado->storeAs("vacaciones/{$vacacion->id}", 'firmado_'.now()->format('YmdHis').'.xlsx', Vacacion::DISCO)
            : $this->firma->firmar($vacacion, $firmante);

        DB::transaction(function () use ($vacacion, $firmante, $ruta) {
            $vacacion->update([
                'formato_firmado_ruta' => $ruta,
                'firmado_por' => $firmante->id,
                'firmado_at' => now(),
                'estado' => EstadoVacacion::Pendiente,
                'actualizado_por' => $firmante->id,
            ]);

            // Si se aprueba tarde (ya empezaron), pasa de una vez a gozando o gozado
            $this->actualizarPorFecha($vacacion);
        });

        $vacacion->colaborador->notify(new VacacionNotificacion($vacacion, 'aprobada', $firmante->name));

        return $vacacion;
    }

    /** Devuelve el formato al colaborador con una observación para que lo corrija. */
    public function observar(Vacacion $vacacion, string $motivo, User $usuario): Vacacion
    {
        $this->exigirEstado($vacacion, $vacacion->estado === EstadoVacacion::PorRevisar, 'Solo se observa un formato por revisar.');

        $vacacion->update([
            'estado' => EstadoVacacion::Creado,
            'motivo' => $motivo,
            'actualizado_por' => $usuario->id,
        ]);

        $vacacion->colaborador->notify(new VacacionNotificacion($vacacion, 'observada', $usuario->name));

        return $vacacion;
    }

    public function anular(Vacacion $vacacion, string $motivo, User $usuario): Vacacion
    {
        $this->exigirEstado($vacacion, $vacacion->estado->esAnulable(), 'Solo se anulan las vacaciones que aún no empiezan.');

        $vacacion->update([
            'estado' => EstadoVacacion::Anulado,
            'motivo' => $motivo,
            'actualizado_por' => $usuario->id,
        ]);

        $vacacion->colaborador->notify(new VacacionNotificacion($vacacion, 'anulada', $usuario->name));

        return $vacacion;
    }

    /** Ya se procesaron en planilla. */
    public function liquidar(Vacacion $vacacion, User $usuario): Vacacion
    {
        $this->exigirEstado($vacacion, $vacacion->estado === EstadoVacacion::Gozado, 'Solo se liquidan las vacaciones gozadas.');

        $vacacion->update(['estado' => EstadoVacacion::Liquidado, 'actualizado_por' => $usuario->id]);

        return $vacacion;
    }

    /** Se pagan sin gozarse (vacaciones "negras"). */
    public function marcarNegras(Vacacion $vacacion, User $usuario): Vacacion
    {
        $this->exigirEstado($vacacion, $vacacion->estado === EstadoVacacion::Pendiente, 'Solo se marcan como negras las vacaciones aprobadas que aún no empiezan.');

        $vacacion->update(['estado' => EstadoVacacion::Negras, 'actualizado_por' => $usuario->id]);

        return $vacacion;
    }

    /**
     * Pendiente → Gozando desde la fecha de inicio, y Gozando → Gozado después de la de fin.
     * Lo corre vacaciones:actualizar-estados cada día; devuelve cuántas cambiaron.
     */
    public function actualizarEstados(?CarbonImmutable $hoy = null): int
    {
        $hoy ??= CarbonImmutable::today();

        $gozadas = Vacacion::query()
            ->whereIn('estado', [EstadoVacacion::Pendiente, EstadoVacacion::Gozando])
            ->whereDate('fecha_fin', '<', $hoy)
            ->update(['estado' => EstadoVacacion::Gozado]);

        $empezadas = Vacacion::query()
            ->where('estado', EstadoVacacion::Pendiente)
            ->whereDate('fecha_inicio', '<=', $hoy)
            ->update(['estado' => EstadoVacacion::Gozando]);

        return $gozadas + $empezadas;
    }

    /** Lleva unas vacaciones aprobadas al estado que les toca según la fecha de hoy. */
    private function actualizarPorFecha(Vacacion $vacacion): Vacacion
    {
        if (! in_array($vacacion->estado, [EstadoVacacion::Pendiente, EstadoVacacion::Gozando, EstadoVacacion::Gozado], true)) {
            return $vacacion;
        }

        $hoy = today();
        $estado = match (true) {
            $vacacion->fecha_fin->lt($hoy) => EstadoVacacion::Gozado,
            $vacacion->fecha_inicio->lte($hoy) => EstadoVacacion::Gozando,
            default => EstadoVacacion::Pendiente,
        };

        if ($estado !== $vacacion->estado) {
            $vacacion->update(['estado' => $estado]);
        }

        return $vacacion;
    }

    /**
     * @param  array{fecha_inicio: string, fecha_fin: string}  $datos
     * @return array{0: CarbonImmutable, 1: CarbonImmutable}
     */
    private function fechas(array $datos): array
    {
        return [CarbonImmutable::parse($datos['fecha_inicio'])->startOfDay(), CarbonImmutable::parse($datos['fecha_fin'])->startOfDay()];
    }

    /** Un colaborador no puede tener dos vacaciones vigentes que se crucen. */
    private function validarSinCruce(int $userId, CarbonImmutable $inicio, CarbonImmutable $fin, ?int $exceptoId = null): void
    {
        $cruce = Vacacion::query()
            ->delColaborador($userId)
            ->whereNotIn('estado', [EstadoVacacion::Anulado])
            ->when($exceptoId, fn ($q) => $q->whereKeyNot($exceptoId))
            ->whereDate('fecha_inicio', '<=', $fin)
            ->whereDate('fecha_fin', '>=', $inicio)
            ->first();

        if ($cruce) {
            throw ValidationException::withMessages([
                'fecha_inicio' => "Se cruza con las vacaciones {$cruce->codigo} del {$cruce->fecha_inicio->format('d/m/Y')} al {$cruce->fecha_fin->format('d/m/Y')}.",
            ]);
        }
    }

    private function exigirEstado(Vacacion $vacacion, bool $permitido, string $mensaje): void
    {
        if (! $permitido) {
            throw ValidationException::withMessages(['estado' => $mensaje]);
        }
    }

    /** Ruta del formato vigente para descargarlo (el firmado si existe). */
    public function rutaParaDescargar(Vacacion $vacacion, bool $original = false): ?string
    {
        $ruta = $original ? $vacacion->formato_ruta : $vacacion->rutaFormatoVigente();

        return $ruta && Storage::disk(Vacacion::DISCO)->exists($ruta) ? $ruta : null;
    }
}
