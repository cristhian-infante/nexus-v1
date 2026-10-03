// resources/js/pages/inventario/asignaciones/components/form/DatosAveria.tsx
// Motivos de devolución (los que acepta el backend) y, si es avería, su causa y el costo de reparación.
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

export const MOTIVOS_DEVOLUCION = [
    { value: 'AVERIA', label: 'Avería' },
    { value: 'CESE', label: 'Finalización de contrato' },
    { value: 'ACTUALIZACION', label: 'Actualización / Reemplazo' },
    { value: 'PRESTAMO', label: 'Fin de préstamo' },
    { value: 'OTRO', label: 'Otro' },
];

const CAUSAS = [
    {
        value: 'FALLA_EQUIPO',
        label: 'Falla del equipo',
        ayuda: 'Desgaste o defecto: no se cobra.',
    },
    {
        value: 'ERROR_USUARIO',
        label: 'Error del usuario',
        ayuda: 'Golpe, caída, líquido…: se registra el costo.',
    },
];

export type DatosAveriaValor = {
    causa: string;
    costo: string;
    moneda: 'PEN' | 'USD';
};

export const AVERIA_VACIA: DatosAveriaValor = {
    causa: '',
    costo: '',
    moneda: 'PEN',
};

/** Qué falta para poder enviar una avería; null si está completa (o si el motivo no es avería). */
export function faltaEnAveria(
    motivo: string,
    averia: DatosAveriaValor,
): string | null {
    if (motivo !== 'AVERIA') return null;
    if (!averia.causa)
        return 'Indica si la avería fue por falla del equipo o por error del usuario.';
    if (averia.causa === 'ERROR_USUARIO' && !(Number(averia.costo) > 0))
        return 'Indica el precio de reparación.';
    return null;
}

/** Agrega al envío la causa y el costo, solo cuando aplican. */
export function agregarAveria(
    formData: FormData,
    motivo: string,
    averia: DatosAveriaValor,
) {
    if (motivo !== 'AVERIA' || !averia.causa) return;
    formData.append('causa_averia', averia.causa);
    if (averia.causa === 'ERROR_USUARIO') {
        formData.append('costo_reparacion', averia.costo);
        formData.append('moneda_reparacion', averia.moneda);
    }
}

/** Causa de la avería y, si fue error del usuario, el precio de reparación. */
export function DatosAveria({
    valor,
    onChange,
    disabled,
    errores = {},
}: {
    valor: DatosAveriaValor;
    onChange: (valor: DatosAveriaValor) => void;
    disabled?: boolean;
    errores?: Record<string, string>;
}) {
    return (
        <div className="space-y-3 rounded-lg border border-amber-300/60 bg-amber-50/60 p-3 dark:border-amber-900 dark:bg-amber-950/20">
            <div className="space-y-1.5">
                <Label className="required text-sm font-medium">
                    ¿Por qué se averió?
                </Label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {CAUSAS.map((c) => {
                        const activa = valor.causa === c.value;
                        return (
                            <button
                                key={c.value}
                                type="button"
                                disabled={disabled}
                                aria-pressed={activa}
                                onClick={() =>
                                    onChange({
                                        ...valor,
                                        causa: c.value,
                                        costo:
                                            c.value === 'ERROR_USUARIO'
                                                ? valor.costo
                                                : '',
                                    })
                                }
                                className={cn(
                                    'rounded-md border px-3 py-2 text-left transition-colors disabled:opacity-50',
                                    activa
                                        ? 'border-primary bg-primary/10'
                                        : 'border-border bg-background hover:border-primary/50',
                                )}
                            >
                                <span className="block text-sm font-medium">
                                    {c.label}
                                </span>
                                <span className="block text-xs text-muted-foreground">
                                    {c.ayuda}
                                </span>
                            </button>
                        );
                    })}
                </div>
                {errores.causa_averia && (
                    <p className="text-xs text-red-500">
                        {errores.causa_averia}
                    </p>
                )}
            </div>

            {valor.causa === 'ERROR_USUARIO' && (
                <div className="space-y-1.5">
                    <Label
                        htmlFor="costo_reparacion"
                        className="required text-sm font-medium"
                    >
                        Precio de reparación
                    </Label>
                    <div className="flex gap-2">
                        <Select
                            value={valor.moneda}
                            onValueChange={(m) =>
                                onChange({
                                    ...valor,
                                    moneda: m as 'PEN' | 'USD',
                                })
                            }
                            disabled={disabled}
                        >
                            <SelectTrigger className="w-24" aria-label="Moneda">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="PEN">S/</SelectItem>
                                <SelectItem value="USD">US$</SelectItem>
                            </SelectContent>
                        </Select>
                        <Input
                            id="costo_reparacion"
                            type="number"
                            min={0}
                            step="0.01"
                            inputMode="decimal"
                            value={valor.costo}
                            onChange={(e) =>
                                onChange({ ...valor, costo: e.target.value })
                            }
                            placeholder="0.00"
                            disabled={disabled}
                            className={cn(
                                'flex-1',
                                errores.costo_reparacion && 'border-red-500',
                            )}
                        />
                    </div>
                    {errores.costo_reparacion && (
                        <p className="text-xs text-red-500">
                            {errores.costo_reparacion}
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}
