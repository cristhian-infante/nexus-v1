// resources/js/pages/soporte/reportes/components/graficos.tsx
import { useState } from 'react';
import { cn } from '@/lib/utils';

/*
 * Gráficos en SVG/HTML sin librerías. Colores por rol (paleta validada de dataviz):
 *   --serie-1 azul (slot 1) y --serie-2 naranja (slot 2), un paso por modo claro/oscuro.
 * El texto siempre en tinta (foreground / muted), nunca del color de la serie.
 */
export const RAIZ_VIZ =
    '[--serie-1:#2a78d6] [--serie-2:#eb6834] dark:[--serie-1:#3987e5] dark:[--serie-2:#d95926]';

const formatoDia = new Intl.DateTimeFormat('es-PE', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
});
const dia = (iso: string) => formatoDia.format(new Date(`${iso}T00:00:00Z`));

type Punto = { fecha: string; creados: number; resueltos: number };

/**
 * Creados vs resueltos en el tiempo: dos líneas de 2px, cruz con tooltip al pasar el mouse,
 * leyenda arriba y la última cifra rotulada al final de cada línea.
 */
export function SerieTickets({
    puntos,
    agrupacion,
}: {
    puntos: Punto[];
    agrupacion: 'dia' | 'semana';
}) {
    const [activo, setActivo] = useState<number | null>(null);
    const [verTabla, setVerTabla] = useState(false);

    const ancho = 800;
    const alto = 240;
    const margen = { arriba: 12, derecha: 48, abajo: 28, izquierda: 32 };
    const areaAncho = ancho - margen.izquierda - margen.derecha;
    const areaAlto = alto - margen.arriba - margen.abajo;

    const maximo = Math.max(
        1,
        ...puntos.flatMap((p) => [p.creados, p.resueltos]),
    );
    // Techo "redondo" para que las líneas guía caigan en números legibles
    const paso = Math.max(1, Math.ceil(maximo / 4));
    const techo = paso * 4;

    const x = (i: number) =>
        margen.izquierda +
        (puntos.length === 1
            ? areaAncho / 2
            : (i * areaAncho) / (puntos.length - 1));
    const y = (v: number) => margen.arriba + areaAlto - (v / techo) * areaAlto;
    const linea = (clave: 'creados' | 'resueltos') =>
        puntos
            .map(
                (p, i) =>
                    `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p[clave]).toFixed(1)}`,
            )
            .join(' ');

    // Marcas del eje X: como mucho ~8 para que no se encimen
    const cadaCuanto = Math.max(1, Math.ceil(puntos.length / 8));
    const ultimo = puntos[puntos.length - 1];
    const p = activo !== null ? puntos[activo] : null;

    return (
        <div className={RAIZ_VIZ}>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                        <span className="h-0.5 w-4 rounded bg-[var(--serie-1)]" />{' '}
                        Creados
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <span className="h-0.5 w-4 rounded bg-[var(--serie-2)]" />{' '}
                        Resueltos
                    </span>
                    <span>
                        · por {agrupacion === 'semana' ? 'semana' : 'día'}
                    </span>
                </div>
                <button
                    type="button"
                    onClick={() => setVerTabla((v) => !v)}
                    className="text-xs text-primary hover:underline"
                >
                    {verTabla ? 'Ver gráfico' : 'Ver como tabla'}
                </button>
            </div>

            {verTabla ? (
                <div className="max-h-64 overflow-y-auto rounded-lg border">
                    <table className="w-full text-sm">
                        <thead className="sticky top-0 bg-muted text-xs text-muted-foreground">
                            <tr>
                                <th className="px-3 py-1.5 text-left font-medium">
                                    {agrupacion === 'semana'
                                        ? 'Semana del'
                                        : 'Día'}
                                </th>
                                <th className="px-3 py-1.5 text-right font-medium">
                                    Creados
                                </th>
                                <th className="px-3 py-1.5 text-right font-medium">
                                    Resueltos
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {puntos.map((pt) => (
                                <tr key={pt.fecha}>
                                    <td className="px-3 py-1">
                                        {dia(pt.fecha)}
                                    </td>
                                    <td className="px-3 py-1 text-right tabular-nums">
                                        {pt.creados}
                                    </td>
                                    <td className="px-3 py-1 text-right tabular-nums">
                                        {pt.resueltos}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="relative">
                    <svg
                        viewBox={`0 0 ${ancho} ${alto}`}
                        className="h-auto w-full"
                        role="img"
                        aria-label="Tickets creados y resueltos en el período"
                        onMouseLeave={() => setActivo(null)}
                    >
                        {/* Guías recesivas */}
                        {[0, 1, 2, 3, 4].map((n) => (
                            <g key={n}>
                                <line
                                    x1={margen.izquierda}
                                    x2={ancho - margen.derecha}
                                    y1={y(n * paso)}
                                    y2={y(n * paso)}
                                    className="stroke-border"
                                    strokeWidth={1}
                                    strokeDasharray={
                                        n === 0 ? undefined : '3 4'
                                    }
                                />
                                <text
                                    x={margen.izquierda - 8}
                                    y={y(n * paso)}
                                    dy="0.32em"
                                    textAnchor="end"
                                    className="fill-muted-foreground text-[11px]"
                                >
                                    {n * paso}
                                </text>
                            </g>
                        ))}
                        {puntos.map((pt, i) =>
                            i % cadaCuanto === 0 ? (
                                <text
                                    key={pt.fecha}
                                    x={x(i)}
                                    y={alto - 8}
                                    textAnchor="middle"
                                    className="fill-muted-foreground text-[11px]"
                                >
                                    {dia(pt.fecha)}
                                </text>
                            ) : null,
                        )}

                        <path
                            d={linea('creados')}
                            fill="none"
                            stroke="var(--serie-1)"
                            strokeWidth={2}
                            strokeLinejoin="round"
                            strokeLinecap="round"
                        />
                        <path
                            d={linea('resueltos')}
                            fill="none"
                            stroke="var(--serie-2)"
                            strokeWidth={2}
                            strokeLinejoin="round"
                            strokeLinecap="round"
                        />

                        {/* Rótulo directo: el último valor de cada serie */}
                        {ultimo && (
                            <>
                                <text
                                    x={x(puntos.length - 1) + 8}
                                    y={y(ultimo.creados)}
                                    dy="0.32em"
                                    className="fill-foreground text-[11px] font-medium"
                                >
                                    {ultimo.creados}
                                </text>
                                <text
                                    x={x(puntos.length - 1) + 8}
                                    y={
                                        y(ultimo.resueltos) +
                                        (ultimo.resueltos === ultimo.creados
                                            ? 13
                                            : 0)
                                    }
                                    dy="0.32em"
                                    className="fill-muted-foreground text-[11px] font-medium"
                                >
                                    {ultimo.resueltos}
                                </text>
                            </>
                        )}

                        {/* Cruz del punto activo */}
                        {p && activo !== null && (
                            <g>
                                <line
                                    x1={x(activo)}
                                    x2={x(activo)}
                                    y1={margen.arriba}
                                    y2={margen.arriba + areaAlto}
                                    className="stroke-muted-foreground/40"
                                    strokeWidth={1}
                                />
                                <circle
                                    cx={x(activo)}
                                    cy={y(p.creados)}
                                    r={4.5}
                                    fill="var(--serie-1)"
                                    className="stroke-background"
                                    strokeWidth={2}
                                />
                                <circle
                                    cx={x(activo)}
                                    cy={y(p.resueltos)}
                                    r={4.5}
                                    fill="var(--serie-2)"
                                    className="stroke-background"
                                    strokeWidth={2}
                                />
                            </g>
                        )}

                        {/* Zonas de captura, más anchas que la marca */}
                        {puntos.map((pt, i) => {
                            const mitad =
                                puntos.length === 1
                                    ? areaAncho / 2
                                    : areaAncho / (puntos.length - 1) / 2;
                            return (
                                <rect
                                    key={pt.fecha}
                                    x={x(i) - mitad}
                                    y={margen.arriba}
                                    width={mitad * 2}
                                    height={areaAlto}
                                    fill="transparent"
                                    onMouseEnter={() => setActivo(i)}
                                />
                            );
                        })}
                    </svg>

                    {p && activo !== null && (
                        <div
                            className="pointer-events-none absolute top-2 z-10 min-w-36 -translate-x-1/2 rounded-lg border bg-popover px-3 py-2 text-xs shadow-lg"
                            style={{ left: `${(x(activo) / ancho) * 100}%` }}
                        >
                            <p className="mb-1 font-medium">
                                {agrupacion === 'semana'
                                    ? `Semana del ${dia(p.fecha)}`
                                    : dia(p.fecha)}
                            </p>
                            <p className="flex items-center justify-between gap-4">
                                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                                    <span className="size-2 rounded-full bg-[var(--serie-1)]" />{' '}
                                    Creados
                                </span>
                                <span className="font-semibold tabular-nums">
                                    {p.creados}
                                </span>
                            </p>
                            <p className="flex items-center justify-between gap-4">
                                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                                    <span className="size-2 rounded-full bg-[var(--serie-2)]" />{' '}
                                    Resueltos
                                </span>
                                <span className="font-semibold tabular-nums">
                                    {p.resueltos}
                                </span>
                            </p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

/**
 * Barras horizontales de una sola serie (un solo color): categoría, zona, prioridad. El valor va
 * rotulado al final de cada barra y el porcentaje en el tooltip.
 */
export function BarrasHorizontales({
    datos,
    vacio = 'Sin datos en el período',
}: {
    datos: { nombre: string; total: number }[];
    vacio?: string;
}) {
    const total = datos.reduce((s, d) => s + d.total, 0);
    const maximo = Math.max(1, ...datos.map((d) => d.total));

    if (total === 0) {
        return (
            <p className="py-6 text-center text-sm text-muted-foreground">
                {vacio}
            </p>
        );
    }

    return (
        <ul className={cn('space-y-2.5', RAIZ_VIZ)}>
            {datos.map((d) => (
                <li
                    key={d.nombre}
                    className="group grid grid-cols-[minmax(0,9rem)_1fr] items-center gap-3 text-sm"
                    title={`${d.nombre}: ${d.total} (${Math.round((d.total * 100) / total)} %)`}
                >
                    <span className="truncate text-muted-foreground">
                        {d.nombre}
                    </span>
                    <span className="flex items-center gap-2">
                        {/* Barra fina (≤ 24px), extremo redondeado de 4px, anclada al eje */}
                        <span
                            className="h-3.5 rounded-r-[4px] bg-[var(--serie-1)] transition-opacity group-hover:opacity-80"
                            style={{
                                width: `${Math.max(2, (d.total / maximo) * 85)}%`,
                            }}
                        />
                        <span className="shrink-0 text-xs font-medium tabular-nums">
                            {d.total}
                        </span>
                    </span>
                </li>
            ))}
        </ul>
    );
}

/** Barra de cumplimiento 0-100 % para tablas (con el número al lado: nunca solo color). */
export function BarraPorcentaje({ valor }: { valor: number | null }) {
    if (valor === null)
        return <span className="text-xs text-muted-foreground">—</span>;

    return (
        <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                <span
                    className={cn(
                        'block h-full rounded-full',
                        valor >= 90
                            ? 'bg-emerald-500'
                            : valor >= 70
                              ? 'bg-amber-500'
                              : 'bg-red-500',
                    )}
                    style={{ width: `${valor}%` }}
                />
            </span>
            <span className="text-xs font-medium tabular-nums">{valor} %</span>
        </span>
    );
}
