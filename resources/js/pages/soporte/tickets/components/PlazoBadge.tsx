// resources/js/pages/soporte/tickets/components/PlazoBadge.tsx
import {
    AlarmClock,
    CircleCheck,
    CirclePause,
    CircleX,
    Clock,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SlaResolucion } from '../types';
import { fechaHora } from './badges';

/** "2 h 15 min", "3 días", "40 min": cuánto falta o cuánto se pasó. */
export function duracion(segundos: number): string {
    const s = Math.abs(segundos);
    const dias = Math.floor(s / 86400);
    const horas = Math.floor((s % 86400) / 3600);
    const minutos = Math.floor((s % 3600) / 60);

    if (dias >= 1)
        return `${dias} ${dias === 1 ? 'día' : 'días'}${horas ? ` ${horas} h` : ''}`;
    if (horas >= 1) return `${horas} h${minutos ? ` ${minutos} min` : ''}`;
    return `${Math.max(1, minutos)} min`;
}

const restante = (sla: SlaResolucion) =>
    sla.estado === 'pausada'
        ? (sla.restante_segundos ?? 0)
        : sla.vence_at
          ? Math.round((new Date(sla.vence_at).getTime() - Date.now()) / 1000)
          : 0;

const ESTILOS: Record<
    string,
    { icono: LucideIcon; clase: string; texto: (s: SlaResolucion) => string }
> = {
    a_tiempo: {
        icono: Clock,
        clase: 'text-muted-foreground',
        texto: (s) => `Vence en ${duracion(restante(s))}`,
    },
    por_vencer: {
        icono: AlarmClock,
        clase: 'text-amber-600 dark:text-amber-400 font-medium',
        texto: (s) => `Vence en ${duracion(restante(s))}`,
    },
    vencida: {
        icono: AlarmClock,
        clase: 'text-red-600 dark:text-red-400 font-medium',
        texto: (s) => `Vencido hace ${duracion(restante(s))}`,
    },
    pausada: {
        icono: CirclePause,
        clase: 'text-slate-500',
        texto: () => 'En pausa',
    },
    cumplida: {
        icono: CircleCheck,
        clase: 'text-emerald-600 dark:text-emerald-400',
        texto: () => 'A tiempo',
    },
    incumplida: {
        icono: CircleX,
        clase: 'text-red-600/80 dark:text-red-400/80',
        texto: () => 'Fuera de plazo',
    },
};

/** Estado del plazo de resolución, en una línea. */
export function PlazoBadge({
    sla,
    className,
}: {
    sla: SlaResolucion;
    className?: string;
}) {
    const estilo = ESTILOS[sla.estado];
    if (!estilo)
        return <span className="text-xs text-muted-foreground">—</span>;
    const Icono = estilo.icono;

    return (
        <span
            className={cn(
                'inline-flex items-center gap-1 text-xs whitespace-nowrap',
                estilo.clase,
                className,
            )}
            title={
                sla.vence_at ? `Plazo: ${fechaHora(sla.vence_at)}` : undefined
            }
            suppressHydrationWarning
        >
            <Icono className="size-3.5 shrink-0" />
            {estilo.texto(sla)}
        </span>
    );
}
