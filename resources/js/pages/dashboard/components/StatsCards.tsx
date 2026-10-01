// resources/js/pages/dashboard/components/StatsCards.tsx
import { Card, CardContent } from '@/components/ui/card';
import {
    Package,
    CheckCircle2,
    Bookmark,
    Wrench,
    Hammer,
    XCircle,
    Archive,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Estadisticas } from '../types';

interface StatsCardsProps {
    estadisticas: Estadisticas;
    /** Estado cuya tabla está abierta debajo (null = ninguna) */
    seleccionado?: string | null;
    onSeleccionar?: (estado: string) => void;
}

export function StatsCards({ estadisticas, seleccionado = null, onSeleccionar }: StatsCardsProps) {
    // Total global de equipos (para calcular porcentajes)
    const totalGlobal =
        estadisticas.equipos_disponibles +
        estadisticas.equipos_asignados +
        estadisticas.equipos_reservados +
        estadisticas.equipos_mantenimiento +
        estadisticas.equipos_inoperativos +
        estadisticas.equipos_inactivos +
        estadisticas.equipos_reparacion;

    const pct = (v: number) =>
        totalGlobal > 0 ? ((v / totalGlobal) * 100).toFixed(1) : '0';

    const stats = [
        {
            estado: 'ASIGNADO',
            title: 'Asignados',
            value: estadisticas.equipos_asignados,
            subtitle: `${pct(estadisticas.equipos_asignados)}% del total`,
            icon: Package,
            accent: 'bg-blue-500',
            iconColor: 'text-blue-600 dark:text-blue-400',
            iconBg: 'bg-blue-500/10 dark:bg-blue-500/15',
        },
        {
            estado: 'DISPONIBLE',
            title: 'Disponibles',
            value: estadisticas.equipos_disponibles,
            subtitle: `${pct(estadisticas.equipos_disponibles)}% del total`,
            icon: CheckCircle2,
            accent: 'bg-emerald-500',
            iconColor: 'text-emerald-600 dark:text-emerald-400',
            iconBg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
        },
        {
            estado: 'RESERVADO',
            title: 'Reservados',
            value: estadisticas.equipos_reservados,
            subtitle: `${pct(estadisticas.equipos_reservados)}% del total`,
            icon: Bookmark,
            accent: 'bg-cyan-500',
            iconColor: 'text-cyan-600 dark:text-cyan-400',
            iconBg: 'bg-cyan-500/10 dark:bg-cyan-500/15',
        },
        {
            estado: 'EN_MANTENIMIENTO',
            title: 'Mantenimiento',
            value: estadisticas.equipos_mantenimiento,
            subtitle: `${pct(estadisticas.equipos_mantenimiento)}% del total`,
            icon: Wrench,
            accent: 'bg-amber-500',
            iconColor: 'text-amber-600 dark:text-amber-400',
            iconBg: 'bg-amber-500/10 dark:bg-amber-500/15',
        },
        {
            estado: 'EN_REPARACION',
            title: 'Reparación',
            value: estadisticas.equipos_reparacion,
            subtitle: `${pct(estadisticas.equipos_reparacion)}% del total`,
            icon: Hammer,
            accent: 'bg-orange-500',
            iconColor: 'text-orange-600 dark:text-orange-400',
            iconBg: 'bg-orange-500/10 dark:bg-orange-500/15',
        },
        {
            estado: 'INOPERATIVO',
            title: 'Inoperativos',
            value: estadisticas.equipos_inoperativos,
            subtitle: `${pct(estadisticas.equipos_inoperativos)}% del total`,
            icon: XCircle,
            accent: 'bg-red-500',
            iconColor: 'text-red-600 dark:text-red-400',
            iconBg: 'bg-red-500/10 dark:bg-red-500/15',
        },
        {
            estado: 'INACTIVO',
            title: 'Inactivos',
            value: estadisticas.equipos_inactivos,
            subtitle: `${pct(estadisticas.equipos_inactivos)}% del total`,
            icon: Archive,
            accent: 'bg-slate-500',
            iconColor: 'text-slate-600 dark:text-slate-400',
            iconBg: 'bg-slate-500/10 dark:bg-slate-500/15',
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7">
            {stats.map((stat) => {
                const Icon = stat.icon;
                const activo = seleccionado === stat.estado;
                return (
                    <Card
                        key={stat.title}
                        role="button"
                        tabIndex={0}
                        aria-pressed={activo}
                        title={`Ver los equipos ${stat.title.toLowerCase()}`}
                        onClick={() => onSeleccionar?.(stat.estado)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                onSeleccionar?.(stat.estado);
                            }
                        }}
                        className={cn(
                            'group relative cursor-pointer overflow-hidden border bg-card p-0 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                            activo && 'border-primary/60 ring-2 ring-primary/40 shadow-md',
                        )}
                    >
                        <div className={cn("absolute inset-x-0 top-0 h-0.5", stat.accent)} />

                        <CardContent className="flex flex-col items-start gap-3 p-4">
                            <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-105", stat.iconBg)}>
                                <Icon className={cn("h-[18px] w-[18px]", stat.iconColor)} strokeWidth={2.2} />
                            </div>

                            <div className="space-y-0.5">
                                <p className="text-2xl font-semibold leading-none tracking-tight tabular-nums">
                                    {stat.value}
                                </p>
                                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                                    {stat.title}
                                </p>
                                <p className="text-[10px] text-muted-foreground/70 tabular-nums">
                                    {stat.subtitle}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}