// resources/js/pages/dashboard/components/DistribucionPorTipo.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Estadisticas } from '../types';

interface DistribucionPorTipoProps {
    estadisticas: Estadisticas;
}

interface FilaDistribucion {
    tipo: string;
    disponible: number;
    asignado: number;
    reservado: number;
    mantenimiento: number;
    reparacion: number;
    inoperativo: number;
    inactivo: number;
    total: number;
    // Porcentajes INTERNOS (suman 100% dentro del tipo)
    pctDisponible: number;
    pctAsignado: number;
    pctReservado: number;
    pctMantenimiento: number;
    pctReparacion: number;
    pctInoperativo: number;
    pctInactivo: number;
    // Porcentaje del tipo respecto al total global
    pctDelTotalGlobal: number;
}

export function DistribucionPorTipo({ estadisticas }: DistribucionPorTipoProps) {
    const tipos = Object.keys(estadisticas.equipos_disponibles_por_tipo);

    const filasBase = tipos
        .map((tipo) => {
            const disponible = estadisticas.equipos_disponibles_por_tipo[tipo] || 0;
            const asignado = estadisticas.equipos_asignados_por_tipo[tipo] || 0;
            const reservado = estadisticas.equipos_reservados_por_tipo[tipo] || 0;
            const mantenimiento = estadisticas.equipos_mantenimiento_por_tipo[tipo] || 0;
            const reparacion = estadisticas.equipos_reparacion_por_tipo[tipo] || 0;
            const inoperativo = estadisticas.equipos_inoperativos_por_tipo[tipo] || 0;
            const inactivo = estadisticas.equipos_inactivos_por_tipo[tipo] || 0;

            const total = disponible + asignado + reservado + mantenimiento + reparacion + inoperativo + inactivo;

            // ✅ Porcentajes internos: cada uno es % del propio total del tipo
            const p = (v: number) => (total > 0 ? (v / total) * 100 : 0);

            return {
                tipo,
                disponible,
                asignado,
                reservado,
                mantenimiento,
                reparacion,
                inoperativo,
                inactivo,
                total,
                pctDisponible: p(disponible),
                pctAsignado: p(asignado),
                pctReservado: p(reservado),
                pctMantenimiento: p(mantenimiento),
                pctReparacion: p(reparacion),
                pctInoperativo: p(inoperativo),
                pctInactivo: p(inactivo),
                pctDelTotalGlobal: 0, // se calcula después
            } as FilaDistribucion;
        })
        .filter((f) => f.total > 0)
        .sort((a, b) => b.total - a.total);

    const totalGlobal = filasBase.reduce((acc, f) => acc + f.total, 0);

    const filas = filasBase.map((f) => ({
        ...f,
        pctDelTotalGlobal: totalGlobal > 0 ? (f.total / totalGlobal) * 100 : 0,
    }));

    if (totalGlobal === 0) return null;

    return (
        <Card className="shadow-sm">
            <CardHeader className="pb-4">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2 text-base font-semibold">
                            <BarChart3 className="h-4 w-4 text-muted-foreground" />
                            Distribución por tipo de activo
                        </CardTitle>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Los porcentajes por estado se calculan sobre el 100% de cada tipo · {totalGlobal.toLocaleString('es-PE')} equipos en total
                        </p>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="pt-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b text-left text-[10px] uppercase tracking-wider text-muted-foreground">
                                <th className="pb-2 pr-4 font-medium">Tipo</th>
                                <th className="pb-2 pr-3 text-right font-medium">
                                    <span className="text-emerald-600 dark:text-emerald-400">Disp.</span>
                                </th>
                                <th className="pb-2 pr-3 text-right font-medium">
                                    <span className="text-blue-600 dark:text-blue-400">Asig.</span>
                                </th>
                                <th className="pb-2 pr-3 text-right font-medium">
                                    <span className="text-cyan-600 dark:text-cyan-400">Resv.</span>
                                </th>
                                <th className="pb-2 pr-3 text-right font-medium">
                                    <span className="text-amber-600 dark:text-amber-400">Mant.</span>
                                </th>
                                <th className="pb-2 pr-3 text-right font-medium">
                                    <span className="text-orange-600 dark:text-orange-400">Rep.</span>
                                </th>
                                <th className="pb-2 pr-3 text-right font-medium">
                                    <span className="text-red-600 dark:text-red-400">Inop.</span>
                                </th>
                                <th className="pb-2 pr-3 text-right font-medium">
                                    <span className="text-slate-600 dark:text-slate-400">Inac.</span>
                                </th>
                                <th className="pb-2 pr-4 text-right font-medium">Total</th>
                                <th className="pb-2 text-right font-medium">Peso</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filas.map((fila) => (
                                <tr
                                    key={fila.tipo}
                                    className="group border-b border-border/50 transition-colors last:border-0 hover:bg-muted/40"
                                >
                                    {/* Columna: Tipo */}
                                    <td className="py-2.5 pr-4">
                                        <div className="flex items-center gap-2">
                                            <Package className="h-3.5 w-3.5 text-muted-foreground/60" />
                                            <span className="font-medium">{fila.tipo}</span>
                                        </div>
                                    </td>

                                    {/* Columnas de estado: número + % interno */}
                                    <CeldaEstado valor={fila.disponible} pct={fila.pctDisponible} color="text-emerald-600 dark:text-emerald-400" />
                                    <CeldaEstado valor={fila.asignado} pct={fila.pctAsignado} color="text-blue-600 dark:text-blue-400" />
                                    <CeldaEstado valor={fila.reservado} pct={fila.pctReservado} color="text-cyan-600 dark:text-cyan-400" />
                                    <CeldaEstado valor={fila.mantenimiento} pct={fila.pctMantenimiento} color="text-amber-600 dark:text-amber-400" />
                                    <CeldaEstado valor={fila.reparacion} pct={fila.pctReparacion} color="text-orange-600 dark:text-orange-400" />
                                    <CeldaEstado valor={fila.inoperativo} pct={fila.pctInoperativo} color="text-red-600 dark:text-red-400" />
                                    <CeldaEstado valor={fila.inactivo} pct={fila.pctInactivo} color="text-slate-600 dark:text-slate-400" />

                                    {/* Total del tipo */}
                                    <td className="py-2.5 pr-4 text-right">
                                        <div className="flex flex-col items-end gap-1">
                                            <span className="font-semibold tabular-nums">{fila.total}</span>
                                            <div className="h-1 w-14 overflow-hidden rounded-full bg-muted">
                                                <div
                                                    className={cn(
                                                        'h-full rounded-full transition-all',
                                                        fila.pctDisponible >= 70
                                                            ? 'bg-emerald-500'
                                                            : fila.pctDisponible >= 40
                                                            ? 'bg-amber-500'
                                                            : 'bg-red-500'
                                                    )}
                                                    style={{ width: `${fila.pctDisponible}%` }}
                                                    title={`${fila.pctDisponible.toFixed(1)}% disponible`}
                                                />
                                            </div>
                                        </div>
                                    </td>

                                    {/* Peso del tipo en el total global */}
                                    <td className="py-2.5 text-right tabular-nums text-xs text-muted-foreground">
                                        {fila.pctDelTotalGlobal.toFixed(1)}%
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Footer */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs">
                    <span className="text-muted-foreground">
                        {filas.length} tipos de activo · cada fila suma 100%
                    </span>
                    <span className="font-medium">
                        Total: <span className="tabular-nums">{totalGlobal.toLocaleString('es-PE')}</span> equipos
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}

/**
 * Celda con número y porcentaje interno (del tipo).
 */
function CeldaEstado({
    valor,
    pct,
    color,
}: {
    valor: number;
    pct: number;
    color: string;
}) {
    if (valor === 0) {
        return (
            <td className="py-2.5 pr-3 text-right">
                <span className="text-muted-foreground/30">—</span>
            </td>
        );
    }

    return (
        <td className="py-2.5 pr-3 text-right">
            <div className="flex flex-col items-end leading-tight">
                <span className={cn('font-medium tabular-nums', color)}>{valor}</span>
                <span className="text-[10px] tabular-nums text-muted-foreground">
                    {pct.toFixed(1)}%
                </span>
            </div>
        </td>
    );
}