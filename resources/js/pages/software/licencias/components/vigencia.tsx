// resources/js/pages/software/licencias/components/vigencia.tsx
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Licencia, Vigencia } from '../types';

export const VIGENCIA_CONFIG: Record<Vigencia, { label: string; clase: string }> = {
    vigente: { label: 'Vigente', clase: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400' },
    por_vencer: { label: 'Por vencer', clase: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400' },
    vencida: { label: 'Vencida', clase: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400' },
    sin_vencimiento: { label: 'Perpetua', clase: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
};

export const OPCIONES_VIGENCIA = (Object.keys(VIGENCIA_CONFIG) as Vigencia[]).map((value) => ({
    value,
    label: VIGENCIA_CONFIG[value].label,
}));

export const formatFecha = (fecha: string | null | undefined) =>
    fecha ? new Date(`${fecha.slice(0, 10)}T00:00:00`).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }) : '-';

/** "Vence en 12 días", "Venció hace 3 días", "Vence hoy" */
export function textoVencimiento(licencia: Pick<Licencia, 'dias_para_vencer' | 'fecha_vencimiento'>): string {
    const dias = licencia.dias_para_vencer;
    if (dias === null) return 'Sin vencimiento';
    if (dias === 0) return 'Vence hoy';
    if (dias > 0) return `Vence en ${dias} ${dias === 1 ? 'día' : 'días'}`;
    return `Venció hace ${Math.abs(dias)} ${dias === -1 ? 'día' : 'días'}`;
}

export function VigenciaBadge({ vigencia, className }: { vigencia: Vigencia; className?: string }) {
    const config = VIGENCIA_CONFIG[vigencia];
    return (
        <Badge variant="outline" className={cn('border-transparent', config.clase, className)}>
            {config.label}
        </Badge>
    );
}

/** Puestos usados / total con barra de ocupación */
export function PuestosUso({ usados, total }: { usados: number; total: number }) {
    const porcentaje = total > 0 ? Math.min(100, Math.round((usados / total) * 100)) : 0;
    const lleno = usados >= total;
    return (
        <div className="w-24">
            <div className="text-xs font-medium">
                {usados} / {total}
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className={cn('h-full rounded-full', lleno ? 'bg-red-500' : 'bg-primary')} style={{ width: `${porcentaje}%` }} />
            </div>
        </div>
    );
}
