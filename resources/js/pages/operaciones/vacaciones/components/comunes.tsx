// resources/js/pages/operaciones/vacaciones/components/comunes.tsx
import { cn } from '@/lib/utils';
import type { EstadoVacacion } from '../types';

/** Mismos colores que el registro anterior: liquidado verde, gozado ámbar, anulado rojo, negras gris. */
const CLASES_ESTADO: Record<EstadoVacacion, string> = {
    creado: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
    por_revisar:
        'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300',
    pendiente: 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300',
    gozando: 'bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300',
    gozado: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    liquidado:
        'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
    anulado: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
    negras: 'bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200',
};

export function EstadoVacacionBadge({
    estado,
    etiqueta,
    className,
}: {
    estado: EstadoVacacion;
    etiqueta: string;
    className?: string;
}) {
    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap uppercase',
                CLASES_ESTADO[estado],
                className,
            )}
        >
            {etiqueta}
        </span>
    );
}

/** "2026-09-28" → "28 sep 2026" (sin pasar por UTC, que correría un día). */
export function fechaCorta(fecha: string): string {
    const [anio, mes, dia] = fecha.split('-').map(Number);

    return new Date(anio, mes - 1, dia).toLocaleDateString('es-PE', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}

/** Días calendario entre dos fechas, contando ambas (igual que Vacacion::diasEntre). */
export function diasEntre(inicio: string, fin: string): number {
    if (!inicio || !fin) {
        return 0;
    }

    const [a1, m1, d1] = inicio.split('-').map(Number);
    const [a2, m2, d2] = fin.split('-').map(Number);
    const dias =
        Math.round(
            (Date.UTC(a2, m2 - 1, d2) - Date.UTC(a1, m1 - 1, d1)) / 86_400_000,
        ) + 1;

    return dias > 0 ? dias : 0;
}

/** "2026-09-28" → "2026-40": año y semana ISO (igual que Vacacion::codigoPara). */
export function codigoVacacion(inicio: string): string {
    if (!inicio) {
        return '';
    }

    const [anio, mes, dia] = inicio.split('-').map(Number);
    const fecha = new Date(Date.UTC(anio, mes - 1, dia));
    // El jueves de esa semana decide el año ISO
    const diaSemana = fecha.getUTCDay() || 7;
    fecha.setUTCDate(fecha.getUTCDate() + 4 - diaSemana);
    const inicioAnio = new Date(Date.UTC(fecha.getUTCFullYear(), 0, 1));
    const semana = Math.ceil(
        ((fecha.getTime() - inicioAnio.getTime()) / 86_400_000 + 1) / 7,
    );

    return `${fecha.getUTCFullYear()}-${String(semana).padStart(2, '0')}`;
}
