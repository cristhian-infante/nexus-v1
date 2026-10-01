// resources/js/pages/dashboard/components/EquipoCard.tsx
// Un equipo asignado a la persona: todo a la vista, sin expandir, mismo alto en toda la grilla.
import { Link } from '@inertiajs/react';
import {
    AlertTriangle,
    CalendarDays,
    ChevronRight,
    Clock,
    Hash,
    Tag,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import {
    formatDateShort,
    getEstadoColor,
    getEstadoLabel,
    getTipoIcon,
} from '../helpers';
import type { Asignacion } from '../types';

/** "ThinkPad E14": el modelo comercial; si no hay, tipo + fabricante; si no, la etiqueta. */
function nombreDelEquipo(equipo: NonNullable<Asignacion['equipo']>): string {
    return (
        equipo.modelo?.nombre ||
        [equipo.tipo_activo?.nombre, equipo.fabricante?.nombre]
            .filter(Boolean)
            .join(' ') ||
        equipo.etiqueta
    );
}

/** "hace 3 meses": cuánto lleva la persona con el equipo. */
function antiguedad(fecha: string): string {
    const dias = Math.floor(
        (Date.now() - new Date(fecha).getTime()) / 86_400_000,
    );
    if (dias < 1) return 'hoy';
    if (dias < 30) return `hace ${dias} ${dias === 1 ? 'día' : 'días'}`;
    const meses = Math.floor(dias / 30.44);
    if (meses < 12) return `hace ${meses} ${meses === 1 ? 'mes' : 'meses'}`;
    const anios = Math.floor(meses / 12);
    return `hace ${anios} ${anios === 1 ? 'año' : 'años'}`;
}

/** Aviso de devolución pactada: vencida, hoy o próxima. */
function avisoDevolucion(fecha: string | null) {
    if (!fecha) return null;
    const dias = Math.ceil(
        (new Date(fecha).getTime() - Date.now()) / 86_400_000,
    );
    if (dias < 0)
        return {
            texto: `Devolución vencida hace ${Math.abs(dias)} d`,
            clase: 'text-red-600 dark:text-red-400',
            icono: AlertTriangle,
        };
    if (dias === 0)
        return {
            texto: 'Se devuelve hoy',
            clase: 'text-amber-600 dark:text-amber-400',
            icono: Clock,
        };
    return {
        texto: `Se devuelve el ${formatDateShort(fecha)}`,
        clase:
            dias <= 7
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-muted-foreground',
        icono: Clock,
    };
}

function Dato({
    icono: Icono,
    etiqueta,
    children,
    mono,
}: {
    icono: typeof Tag;
    etiqueta: string;
    children: React.ReactNode;
    mono?: boolean;
}) {
    return (
        <div className="min-w-0">
            <dt className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <Icono className="size-3" /> {etiqueta}
            </dt>
            <dd
                className={cn(
                    'mt-0.5 truncate text-sm font-medium',
                    mono && 'font-mono text-[13px]',
                )}
                title={typeof children === 'string' ? children : undefined}
            >
                {children || '—'}
            </dd>
        </div>
    );
}

export function EquipoCard({ asignacion }: { asignacion: Asignacion }) {
    const equipo = asignacion.equipo;
    if (!equipo) return null;

    const Icono = getTipoIcon(equipo.tipo_activo?.nombre || '');
    const desde = asignacion.fecha_asignacion || asignacion.created_at;
    const aviso = avisoDevolucion(asignacion.fecha_devolucion_estimada);

    return (
        <Card className="group flex flex-col gap-0 overflow-hidden p-0 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
            <div className="flex items-start gap-3 p-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icono className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                    <p
                        className="truncate font-semibold"
                        title={nombreDelEquipo(equipo)}
                    >
                        {nombreDelEquipo(equipo)}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                        {[equipo.tipo_activo?.nombre, equipo.fabricante?.nombre]
                            .filter(Boolean)
                            .join(' · ') || 'Equipo'}
                    </p>
                </div>
                <Badge
                    variant="outline"
                    className={cn(
                        'shrink-0 text-[10px]',
                        getEstadoColor(equipo.estado),
                    )}
                >
                    {getEstadoLabel(equipo.estado)}
                </Badge>
            </div>

            <dl className="grid flex-1 grid-cols-2 gap-x-4 gap-y-3 border-t bg-muted/20 px-4 py-3">
                <Dato icono={Tag} etiqueta="Etiqueta" mono>
                    {equipo.etiqueta}
                </Dato>
                <Dato icono={Hash} etiqueta="N° de serie" mono>
                    {equipo.numero_serie}
                </Dato>
                <div className="col-span-2 min-w-0">
                    <dt className="flex items-center gap-1 text-[11px] text-muted-foreground">
                        <CalendarDays className="size-3" /> Asignado
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium">
                        {desde ? (
                            <>
                                {formatDateShort(desde)}{' '}
                                <span className="font-normal text-muted-foreground">
                                    · {antiguedad(desde)}
                                </span>
                            </>
                        ) : (
                            '—'
                        )}
                    </dd>
                    {aviso && (
                        <p
                            className={cn(
                                'mt-1 flex items-center gap-1 text-xs font-medium',
                                aviso.clase,
                            )}
                        >
                            <aviso.icono className="size-3" /> {aviso.texto}
                        </p>
                    )}
                </div>
            </dl>

            <Link
                href={`/dashboard/equipos/${equipo.etiqueta}`}
                className="flex items-center justify-between border-t px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/5"
            >
                Ver detalle completo
                <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
        </Card>
    );
}
