// resources/js/pages/inventario/actas/components/ActaDevolucion.tsx
// Datos propios de un acta de devolución: motivo, causa de la avería, costo de reparación, estado y accesorios.
import { PackageCheck } from 'lucide-react';
import { Card } from '@/components/ui/card';
import type { Acta } from '../types/types';

const MOTIVOS: Record<string, string> = {
    AVERIA: 'Avería',
    CESE: 'Finalización de contrato',
    ACTUALIZACION: 'Actualización / Reemplazo',
    PRESTAMO: 'Fin de préstamo',
    OTRO: 'Otro',
};

const CAUSAS: Record<string, string> = {
    FALLA_EQUIPO: 'Falla del equipo',
    ERROR_USUARIO: 'Error del usuario',
};

const ESTADOS: Record<string, string> = {
    BUENO: 'Bueno',
    REGULAR: 'Regular',
    DAÑADO: 'Dañado',
};

const formatoMoneda = (monto: string | number, moneda: string | null) =>
    new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: moneda ?? 'PEN',
    }).format(Number(monto));

function Fila({
    label,
    children,
}: {
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex items-center justify-between gap-4 border-b py-2.5 text-sm last:border-0">
            <span className="text-muted-foreground">{label}</span>
            <span className="text-right font-medium">{children || '—'}</span>
        </div>
    );
}

export function ActaDevolucion({ acta }: { acta: Acta }) {
    const motivo = acta.motivo_devolucion
        ? (MOTIVOS[acta.motivo_devolucion] ?? acta.motivo_devolucion)
        : null;
    const accesorios = (acta.accesorios_devueltos ?? [])
        .filter(Boolean)
        .join(', ');
    const cobra =
        acta.causa_averia === 'ERROR_USUARIO' && acta.costo_reparacion !== null;

    return (
        <Card className="overflow-hidden">
            <div className="flex items-center gap-2.5 border-b px-4 py-2.5">
                <PackageCheck className="h-4 w-4 text-muted-foreground" />
                <h3 className="text-sm font-semibold">
                    Datos de la devolución
                </h3>
            </div>

            <div className="grid grid-cols-1 gap-x-6 px-4 md:grid-cols-2">
                <Fila label="Motivo">{motivo}</Fila>
                {acta.motivo_devolucion === 'AVERIA' && (
                    <Fila label="Causa de la avería">
                        {acta.causa_averia ? CAUSAS[acta.causa_averia] : null}
                    </Fila>
                )}
                {cobra && (
                    <Fila label="Precio de reparación">
                        <span className="text-amber-700 dark:text-amber-400">
                            {formatoMoneda(
                                acta.costo_reparacion!,
                                acta.moneda_reparacion,
                            )}
                        </span>
                    </Fila>
                )}
                <Fila label="Estado físico">
                    {acta.estado_fisico_equipo
                        ? ESTADOS[acta.estado_fisico_equipo]
                        : null}
                </Fila>
                <Fila label="Accesorios devueltos">
                    {accesorios || 'Ninguno'}
                </Fila>
            </div>
        </Card>
    );
}
