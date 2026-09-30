// resources/js/pages/soporte/tickets/components/badges.tsx
import {
    AppWindow,
    Check,
    Database,
    Ellipsis,
    Globe,
    HardDrive,
    KeyRound,
    Laptop,
    type LucideIcon,
    Mail,
    Monitor,
    Phone,
    Printer,
    Shield,
    Smartphone,
    Tag,
    Wifi,
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useInitials } from '@/hooks/use-initials';
import { cn } from '@/lib/utils';
import type { EstadoTicket, PrioridadTicket } from '../types';

// =========================================================
//  Estado y prioridad
// =========================================================

const CLASES_ESTADO: Record<EstadoTicket, { badge: string; punto: string }> = {
    nuevo: {
        badge: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-300',
        punto: 'bg-sky-500',
    },
    en_progreso: {
        badge: 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300',
        punto: 'bg-indigo-500',
    },
    esperando_usuario: {
        badge: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300',
        punto: 'bg-amber-500',
    },
    resuelto: {
        badge: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300',
        punto: 'bg-emerald-500',
    },
    cerrado: {
        badge: 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400',
        punto: 'bg-slate-400',
    },
};

export const CLASES_PRIORIDAD: Record<
    PrioridadTicket,
    { texto: string; barras: number; borde: string }
> = {
    baja: {
        texto: 'text-slate-500',
        barras: 1,
        borde: 'border-l-slate-300 dark:border-l-slate-700',
    },
    media: {
        texto: 'text-sky-600 dark:text-sky-400',
        barras: 2,
        borde: 'border-l-sky-400',
    },
    alta: {
        texto: 'text-orange-600 dark:text-orange-400',
        barras: 3,
        borde: 'border-l-orange-500',
    },
    critica: {
        texto: 'text-red-600 dark:text-red-400',
        barras: 4,
        borde: 'border-l-red-600',
    },
};

export function EstadoBadge({
    estado,
    etiqueta,
    className,
}: {
    estado: EstadoTicket;
    etiqueta: string;
    className?: string;
}) {
    return (
        <Badge
            variant="outline"
            className={cn(
                'gap-1.5 font-medium',
                CLASES_ESTADO[estado].badge,
                className,
            )}
        >
            <span
                className={cn(
                    'size-1.5 rounded-full',
                    CLASES_ESTADO[estado].punto,
                )}
            />
            {etiqueta}
        </Badge>
    );
}

/** Prioridad como indicador de señal (1 a 4 barras): se lee de un vistazo sin depender solo del color. */
export function PrioridadBadge({
    prioridad,
    etiqueta,
}: {
    prioridad: PrioridadTicket;
    etiqueta: string;
}) {
    const { texto, barras } = CLASES_PRIORIDAD[prioridad];

    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 text-xs font-medium',
                texto,
            )}
        >
            <span className="flex h-3 items-end gap-px" aria-hidden="true">
                {[1, 2, 3, 4].map((n) => (
                    <span
                        key={n}
                        className={cn(
                            'w-[3px] rounded-sm',
                            n <= barras ? 'bg-current' : 'bg-current/20',
                        )}
                        style={{ height: `${n * 25}%` }}
                    />
                ))}
            </span>
            {etiqueta}
        </span>
    );
}

// =========================================================
//  Progreso del ticket
// =========================================================

const PASOS: { estado: EstadoTicket; etiqueta: string }[] = [
    { estado: 'nuevo', etiqueta: 'Recibido' },
    { estado: 'en_progreso', etiqueta: 'En atención' },
    { estado: 'resuelto', etiqueta: 'Resuelto' },
    { estado: 'cerrado', etiqueta: 'Cerrado' },
];

/** "Esperando usuario" es una pausa dentro de la atención: se muestra en el paso de atención. */
const indicePaso = (estado: EstadoTicket) =>
    estado === 'esperando_usuario'
        ? 1
        : PASOS.findIndex((p) => p.estado === estado);

export function ProgresoTicket({ estado }: { estado: EstadoTicket }) {
    const actual = indicePaso(estado);

    return (
        <ol className="flex w-full items-center">
            {PASOS.map((paso, i) => {
                const hecho = i < actual || estado === 'cerrado';
                const enCurso = i === actual && estado !== 'cerrado';
                const etiqueta =
                    enCurso && estado === 'esperando_usuario'
                        ? 'Esperando tu respuesta'
                        : paso.etiqueta;

                return (
                    <li
                        key={paso.estado}
                        className={cn(
                            'flex items-center',
                            i < PASOS.length - 1 && 'flex-1',
                        )}
                    >
                        <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-2">
                            <span
                                className={cn(
                                    'flex size-6 shrink-0 items-center justify-center rounded-full border-2 text-[11px] font-semibold',
                                    hecho &&
                                        'border-primary bg-primary text-primary-foreground',
                                    enCurso &&
                                        'border-primary bg-background text-primary ring-4 ring-primary/15',
                                    !hecho &&
                                        !enCurso &&
                                        'border-muted-foreground/25 text-muted-foreground',
                                )}
                            >
                                {hecho ? (
                                    <Check
                                        className="size-3.5"
                                        strokeWidth={3}
                                    />
                                ) : (
                                    i + 1
                                )}
                            </span>
                            <span
                                className={cn(
                                    'text-center text-[11px] font-medium whitespace-nowrap sm:text-xs',
                                    enCurso
                                        ? 'text-foreground'
                                        : 'text-muted-foreground',
                                )}
                            >
                                {etiqueta}
                            </span>
                        </div>
                        {i < PASOS.length - 1 && (
                            <span
                                className={cn(
                                    'mx-2 h-0.5 flex-1 rounded-full',
                                    i < actual || estado === 'cerrado'
                                        ? 'bg-primary'
                                        : 'bg-muted',
                                )}
                            />
                        )}
                    </li>
                );
            })}
        </ol>
    );
}

// =========================================================
//  Personas y categorías
// =========================================================

export function AvatarPersona({
    nombre,
    className,
    tono = 'neutro',
}: {
    nombre: string | null;
    className?: string;
    tono?: 'neutro' | 'ti' | 'interno';
}) {
    const iniciales = useInitials();

    return (
        <Avatar className={cn('size-8 shrink-0', className)}>
            <AvatarFallback
                className={cn(
                    'text-[11px] font-semibold',
                    tono === 'neutro' && 'bg-muted text-muted-foreground',
                    tono === 'ti' && 'bg-primary/10 text-primary',
                    tono === 'interno' &&
                        'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
                )}
            >
                {nombre ? iniciales(nombre) : '?'}
            </AvatarFallback>
        </Avatar>
    );
}

/** Íconos de categoría: el nombre se guarda en ticket_categorias.icono. */
export const ICONOS: Record<string, LucideIcon> = {
    laptop: Laptop,
    monitor: Monitor,
    printer: Printer,
    smartphone: Smartphone,
    phone: Phone,
    wifi: Wifi,
    globe: Globe,
    mail: Mail,
    'app-window': AppWindow,
    database: Database,
    'hard-drive': HardDrive,
    'key-round': KeyRound,
    shield: Shield,
    tag: Tag,
    ellipsis: Ellipsis,
};

export function IconoCategoria({
    icono,
    className,
}: {
    icono: string | null;
    className?: string;
}) {
    const Icono = (icono && ICONOS[icono]) || Tag;
    return <Icono className={className} />;
}

/** Ícono de la categoría dentro de un recuadro de color, como en el resto de Nexus. */
export function IconoCategoriaCaja({
    icono,
    className,
}: {
    icono: string | null;
    className?: string;
}) {
    return (
        <span
            className={cn(
                'flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary',
                className,
            )}
        >
            <IconoCategoria icono={icono} className="size-[18px]" />
        </span>
    );
}

// =========================================================
//  Formato
// =========================================================

const formatoFechaHora = new Intl.DateTimeFormat('es-PE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    // Fija la zona para que el render del servidor (SSR) y el del navegador coincidan
    timeZone: 'America/Lima',
});

export const fechaHora = (iso: string | null) =>
    iso ? formatoFechaHora.format(new Date(iso)) : '—';

const relativo = new Intl.RelativeTimeFormat('es-PE', { numeric: 'auto' });

/** "hace 5 minutos", "ayer"... Para fechas antiguas (> 30 días) muestra la fecha. */
export function haceCuanto(iso: string): string {
    const segundos = Math.round((new Date(iso).getTime() - Date.now()) / 1000);
    const abs = Math.abs(segundos);
    if (abs < 60) return 'hace un momento';
    if (abs < 3600) return relativo.format(Math.round(segundos / 60), 'minute');
    if (abs < 86400)
        return relativo.format(Math.round(segundos / 3600), 'hour');
    if (abs < 86400 * 30)
        return relativo.format(Math.round(segundos / 86400), 'day');
    return fechaHora(iso);
}

/** Fecha relativa con la fecha exacta al pasar el mouse. */
export function Fecha({ iso, className }: { iso: string; className?: string }) {
    return (
        <time
            dateTime={iso}
            title={fechaHora(iso)}
            className={className}
            suppressHydrationWarning
        >
            {haceCuanto(iso)}
        </time>
    );
}

export const tamanoLegible = (bytes: number) =>
    bytes < 1024 * 1024
        ? `${Math.max(1, Math.round(bytes / 1024))} KB`
        : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
