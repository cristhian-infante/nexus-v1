<?php

namespace App\Services\Inventario\Ventas;

use App\Models\Acta;
use App\Models\Asignacion;
use App\Models\Equipo;
use App\Models\Persona;
use App\Services\Actas\ActaService;
use App\Services\Inventario\Equipos\EquipoService;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

/**
 * Venta de un equipo a un colaborador (formato OSFC-TI-FT-06).
 *
 * Recorrido: DISPONIBLE → se registra la venta → RESERVADO (acta de venta pendiente de firma)
 *   → el comprador firma → INACTIVO (vendido).
 * Si el comprador rechaza el acta o TI anula la venta, el equipo vuelve a DISPONIBLE.
 *
 * La venta es una asignación de tipo VENTA: así el acta usa el mismo flujo que las demás
 * (Mis Actas, firma, PDF) y el equipo no se puede asignar a nadie más mientras tanto.
 */
class VentaService
{
    public const MAX_CUOTAS = 36;

    public function __construct(
        private ActaService $actas,
        private EquipoService $equipos,
    ) {}

    /**
     * @param  array{persona_id: int, precio: float|string, cuotas: int, mes_inicio: string, observaciones?: string|null}  $datos
     */
    public function vender(Equipo $equipo, array $datos): Acta
    {
        if ($equipo->estado !== 'DISPONIBLE' || $equipo->asignacionActual()->exists()) {
            throw ValidationException::withMessages([
                'equipo_id' => "Solo se venden equipos disponibles. Este está {$equipo->estado}.",
            ]);
        }

        $persona = Persona::findOrFail($datos['persona_id']);
        $precio = round((float) $datos['precio'], 2);
        $cronograma = self::cronograma($precio, (int) $datos['cuotas'], $datos['mes_inicio']);

        return DB::transaction(function () use ($equipo, $persona, $precio, $cronograma, $datos) {
            $asignacion = Asignacion::create([
                'equipo_id' => $equipo->id,
                'persona_id' => $persona->id,
                'fecha_asignacion' => now(),
                'tipo_asignacion' => 'VENTA',
                'motivo_asignacion' => 'VENTA',
                'observaciones' => $datos['observaciones'] ?? null,
                'precio_reposicion' => $precio,
                'moneda_reposicion' => 'PEN',
                'entregado_por' => auth()->id(),
                'creado_por' => auth()->id(),
                'actualizado_por' => auth()->id(),
            ]);

            $this->equipos->toggleStatus($equipo, [
                'estado' => 'RESERVADO',
                'motivo' => 'Reservado por venta a '.trim("{$persona->nombres} {$persona->apellidos}").' (pendiente de firma)',
            ], (int) auth()->id());

            return $this->actas->crearActaVenta($asignacion, $precio, $cronograma, $datos['observaciones'] ?? null);
        });
    }

    /** El comprador firmó: el equipo queda vendido (INACTIVO) y la asignación de venta se cierra. */
    public function completar(Acta $acta): void
    {
        $asignacion = $acta->asignacion;
        $asignacion->update([
            'fecha_devolucion' => now(),
            'motivo_devolucion' => 'VENTA',
            'actualizado_por' => auth()->id(),
        ]);

        $this->equipos->toggleStatus($asignacion->equipo, [
            'estado' => 'INACTIVO',
            'motivo' => "Vendido · acta {$acta->codigo_documento} firmada",
        ], (int) auth()->id());
    }

    /** La venta no se concretó (rechazo del comprador o anulación de TI): el equipo vuelve a estar disponible. */
    public function revertir(Acta $acta, string $motivo): void
    {
        $asignacion = $acta->asignacion;
        if ($asignacion->fecha_devolucion === null) {
            $asignacion->update([
                'fecha_devolucion' => now(),
                'motivo_devolucion' => 'VENTA_ANULADA',
                'actualizado_por' => auth()->id(),
            ]);
        }

        if ($asignacion->equipo->estado === 'RESERVADO') {
            $this->equipos->toggleStatus($asignacion->equipo, [
                'estado' => 'DISPONIBLE',
                'motivo' => "Venta no concretada ({$acta->codigo_documento}): {$motivo}",
            ], (int) auth()->id());
        }
    }

    /** TI anula una venta que aún no se firma. */
    public function anular(Acta $acta, string $motivo): Acta
    {
        if (! $acta->esVenta() || ! $acta->estaPendiente()) {
            throw ValidationException::withMessages(['general' => 'Solo se anulan ventas pendientes de firma.']);
        }

        return $this->actas->rechazar($acta, "Venta anulada por TI: {$motivo}");
    }

    /**
     * Cuotas iguales desde el mes de inicio; el redondeo se ajusta en la última para que el
     * total sea exactamente el precio.
     *
     * @return list<array{item: int, periodo: string, monto: float}>
     */
    public static function cronograma(float $precio, int $cuotas, string $mesInicio): array
    {
        $cuotas = max(1, min(self::MAX_CUOTAS, $cuotas));
        $centavos = (int) round($precio * 100);
        $base = intdiv($centavos, $cuotas);
        $inicio = CarbonImmutable::createFromFormat('Y-m-d', "{$mesInicio}-01")->startOfMonth();

        return collect(range(1, $cuotas))->map(fn (int $i) => [
            'item' => $i,
            'periodo' => $inicio->addMonths($i - 1)->format('Y-m'),
            'monto' => ($i === $cuotas ? $centavos - $base * ($cuotas - 1) : $base) / 100,
        ])->all();
    }
}
