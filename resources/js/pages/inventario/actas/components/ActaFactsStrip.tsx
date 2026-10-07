// resources/js/pages/inventario/actas/components/ActaFactsStrip.tsx
import { Acta } from '../types/types';

interface Props {
    acta: Acta;
}

interface Fact {
    label: string;
    value: string;
    sub?: string;
    mono?: boolean;
    warn?: boolean;
}

const MOTIVOS_DEVOLUCION: Record<string, string> = {
    AVERIA: 'Avería',
    CESE: 'Finalización de contrato',
    ACTUALIZACION: 'Actualización / Reemplazo',
    PRESTAMO: 'Fin de préstamo',
    OTRO: 'Otro',
};

export function ActaFactsStrip({ acta }: Props) {
    const snapshot = acta.snapshot_datos;
    const equipo = snapshot?.equipo as any;
    const persona = snapshot?.persona;
    const empresa = snapshot?.empresa;

    const valorPenalidad =
        snapshot?.valor_penalidad ?? acta.asignacion?.precio_reposicion;
    const monedaPenalidad =
        snapshot?.moneda_penalidad ??
        acta.asignacion?.moneda_reposicion ??
        'PEN';
    const simboloMoneda = monedaPenalidad === 'USD' ? '$' : 'S/';

    // 👇 Fallbacks para ambas formas (objeto anidado o string plano)
    const fabricante = equipo?.fabricante?.nombre ?? equipo?.fabricante ?? null;
    const modelo = equipo?.modelo?.nombre ?? equipo?.modelo ?? null;
    const marcaModelo =
        [fabricante, modelo].filter(Boolean).join(' ') ||
        'Sin marca / modelo registrado';

    const items: Fact[] = [
        {
            label: 'Equipo',
            value: equipo?.etiqueta ?? '—',
            sub: marcaModelo,
            mono: true,
        },
        {
            label: 'Beneficiario',
            value:
                [persona?.nombres, persona?.apellidos]
                    .filter(Boolean)
                    .join(' ') || '—',
            sub: persona?.correo ?? undefined,
        },
        {
            label: 'Empresa',
            value: empresa?.razon_social ?? '—',
            sub: empresa?.ruc ? `RUC ${empresa.ruc}` : undefined,
        },
    ];

    const esDevolucion = acta.tipo_documento === 'DEVOLUCION';

    if (acta.tipo_documento === 'VENTA') {
        const cuotas = acta.cronograma_venta ?? [];
        items.push({
            label: 'Precio de venta',
            value: new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(Number(acta.precio_venta ?? 0)),
            sub: cuotas.length ? `En ${cuotas.length} ${cuotas.length === 1 ? 'cuota' : 'cuotas'} por planilla` : undefined,
            warn: true,
        });
    } else if (esDevolucion) {
        // Devolución: lo que importa es si hay que cobrar la reparación
        const cobra =
            acta.causa_averia === 'ERROR_USUARIO' &&
            acta.costo_reparacion !== null;
        if (cobra) {
            items.push({
                label: 'Precio de reparación',
                value: new Intl.NumberFormat('es-PE', {
                    style: 'currency',
                    currency: acta.moneda_reparacion ?? 'PEN',
                }).format(Number(acta.costo_reparacion)),
                sub: 'Avería por error del usuario · lo asume el colaborador',
                warn: true,
            });
        } else {
            items.push({
                label: 'Motivo de devolución',
                value: acta.motivo_devolucion
                    ? (MOTIVOS_DEVOLUCION[acta.motivo_devolucion] ??
                      acta.motivo_devolucion)
                    : '—',
                sub:
                    acta.causa_averia === 'FALLA_EQUIPO'
                        ? 'Falla del equipo · sin costo para el colaborador'
                        : undefined,
            });
        }
    } else if (valorPenalidad) {
        items.push({
            label: 'Penalidad por pérdida/daño',
            value: `${simboloMoneda} ${Number(valorPenalidad).toLocaleString(
                'es-PE',
                { minimumFractionDigits: 2 },
            )}`,
            sub: 'Se cobra al beneficiario',
            warn: true,
        });
    }

    return (
        <div className="grid grid-cols-2 divide-x divide-y overflow-hidden rounded-xl border bg-border md:grid-cols-4 md:divide-y-0">
            {items.map((item) => (
                <div key={item.label} className="min-w-0 bg-card p-4">
                    <p className="mb-1 truncate text-[11px] text-muted-foreground">
                        {item.label}
                    </p>
                    <p
                        className={`truncate font-semibold ${
                            item.mono ? 'font-mono text-sm' : 'text-base'
                        } ${item.warn ? 'text-amber-700 dark:text-amber-400' : ''}`}
                    >
                        {item.value}
                    </p>
                    {item.sub && (
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">
                            {item.sub}
                        </p>
                    )}
                </div>
            ))}
            {items.length < 4 && <div className="hidden bg-card md:block" />}
        </div>
    );
}
