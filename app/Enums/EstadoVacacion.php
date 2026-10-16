<?php

namespace App\Enums;

/**
 * Recorrido de unas vacaciones:
 * Creado (falta el formato del colaborador) → PorRevisar (subió el Excel) → Pendiente (firmado)
 * → Gozando (desde la fecha de inicio) → Gozado (pasó la fecha de fin) → Liquidado (planilla).
 * Anulado y Negras (pagadas sin gozarse) se marcan a mano.
 */
enum EstadoVacacion: string
{
    case Creado = 'creado';
    case PorRevisar = 'por_revisar';
    case Pendiente = 'pendiente';
    case Gozando = 'gozando';
    case Gozado = 'gozado';
    case Liquidado = 'liquidado';
    case Anulado = 'anulado';
    case Negras = 'negras';

    public function etiqueta(): string
    {
        return match ($this) {
            self::Creado => 'Creado',
            self::PorRevisar => 'Por revisar',
            self::Pendiente => 'Pendiente',
            self::Gozando => 'Gozando',
            self::Gozado => 'Gozado',
            self::Liquidado => 'Liquidado',
            self::Anulado => 'Anulado',
            self::Negras => 'Negras',
        };
    }

    public function descripcion(): string
    {
        return match ($this) {
            self::Creado => 'Falta que el colaborador suba su formato de vacaciones.',
            self::PorRevisar => 'El colaborador subió su formato: falta revisarlo y firmarlo.',
            self::Pendiente => 'Formato firmado: las vacaciones empiezan en la fecha de inicio.',
            self::Gozando => 'El colaborador está de vacaciones.',
            self::Gozado => 'Las vacaciones terminaron.',
            self::Liquidado => 'Las vacaciones se procesaron en planilla.',
            self::Anulado => 'Las vacaciones se anularon.',
            self::Negras => 'Las vacaciones se pagan sin gozarse.',
        };
    }

    /** Todavía no empiezan: se pueden anular o cambiar de fechas. */
    public function esAnulable(): bool
    {
        return in_array($this, [self::Creado, self::PorRevisar, self::Pendiente], true);
    }

    /** El colaborador puede subir (o volver a subir) su formato. */
    public function aceptaFormato(): bool
    {
        return in_array($this, [self::Creado, self::PorRevisar], true);
    }

    /** Opciones para selects del front: [{ value, label }] */
    public static function opciones(): array
    {
        return array_map(fn (self $e) => ['value' => $e->value, 'label' => $e->etiqueta()], self::cases());
    }
}
