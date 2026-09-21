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

export function ActaFactsStrip({ acta }: Props) {
    const snapshot = acta.snapshot_datos;
    const equipo = snapshot?.equipo as any;
    const persona = snapshot?.persona;
    const empresa = snapshot?.empresa;

    const valorPenalidad =
        snapshot?.valor_penalidad ?? acta.asignacion?.precio_reposicion;
    const monedaPenalidad =
        snapshot?.moneda_penalidad ?? acta.asignacion?.moneda_reposicion ?? 'PEN';
    const simboloMoneda = monedaPenalidad === 'USD' ? '$' : 'S/';

    // 👇 Fallbacks para ambas formas (objeto anidado o string plano)
    const fabricante =
        equipo?.fabricante?.nombre ?? equipo?.fabricante ?? null;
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

    if (valorPenalidad) {
        items.push({
            label: 'Penalidad por pérdida/daño',
            value: `${simboloMoneda} ${Number(valorPenalidad).toLocaleString(
                'es-PE',
                { minimumFractionDigits: 2 }
            )}`,
            sub: 'Se cobra al beneficiario',
            warn: true,
        });
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 rounded-xl border overflow-hidden divide-x divide-y md:divide-y-0 bg-border">
            {items.map((item) => (
                <div key={item.label} className="bg-card p-4 min-w-0">
                    <p className="text-[11px] text-muted-foreground mb-1 truncate">
                        {item.label}
                    </p>
                    <p
                        className={`font-semibold truncate ${
                            item.mono ? 'font-mono text-sm' : 'text-base'
                        } ${item.warn ? 'text-amber-700' : ''}`}
                    >
                        {item.value}
                    </p>
                    {item.sub && (
                        <p className="text-xs text-muted-foreground mt-0.5 truncate">
                            {item.sub}
                        </p>
                    )}
                </div>
            ))}
        </div>
    );
}