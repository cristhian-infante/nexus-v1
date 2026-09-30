// resources/js/pages/soporte/tickets/components/PanelPlazos.tsx
import { Timer } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SlaRespuesta, SlaResolucion } from '../types';
import { fechaHora } from './badges';
import { duracion, PlazoBadge } from './PlazoBadge';

const RESPUESTA: Record<
    SlaRespuesta['estado'],
    { texto: string; clase: string }
> = {
    pendiente: { texto: 'Pendiente', clase: 'text-muted-foreground' },
    vencida: {
        texto: 'Vencida',
        clase: 'text-red-600 dark:text-red-400 font-medium',
    },
    cumplida: {
        texto: 'A tiempo',
        clase: 'text-emerald-600 dark:text-emerald-400',
    },
    incumplida: {
        texto: 'Fuera de plazo',
        clase: 'text-red-600/80 dark:text-red-400/80',
    },
    sin_plazo: { texto: '—', clase: 'text-muted-foreground' },
};

function Fila({
    titulo,
    estado,
    detalle,
}: {
    titulo: string;
    estado: React.ReactNode;
    detalle: string | null;
}) {
    return (
        <div className="flex items-start justify-between gap-3 border-b py-2 last:border-0">
            <div>
                <p className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                    {titulo}
                </p>
                {detalle && (
                    <p
                        className="text-[11px] text-muted-foreground"
                        suppressHydrationWarning
                    >
                        {detalle}
                    </p>
                )}
            </div>
            <div className="text-right text-xs">{estado}</div>
        </div>
    );
}

/** Plazos de primera respuesta y de resolución del ticket. */
export function PanelPlazos({
    sla,
    creadoAt,
}: {
    sla: { respuesta: SlaRespuesta; resolucion: SlaResolucion };
    creadoAt: string;
}) {
    if (sla.resolucion.estado === 'sin_plazo') return null;

    const { respuesta, resolucion } = sla;
    const tardoEnResponder = respuesta.cumplida_at
        ? duracion(
              Math.round(
                  (new Date(respuesta.cumplida_at).getTime() -
                      new Date(creadoAt).getTime()) /
                      1000,
              ),
          )
        : null;

    return (
        <div className="rounded-xl border bg-card shadow-xs">
            <div className="flex items-center gap-2 border-b bg-muted/30 px-4 py-2.5 text-sm font-semibold">
                <Timer className="size-4 text-primary" /> Plazos
            </div>
            <div className="px-4 py-1">
                <Fila
                    titulo="Primera respuesta"
                    estado={
                        <span className={cn(RESPUESTA[respuesta.estado].clase)}>
                            {RESPUESTA[respuesta.estado].texto}
                        </span>
                    }
                    detalle={
                        tardoEnResponder
                            ? `Respondió en ${tardoEnResponder}`
                            : respuesta.vence_at
                              ? `Límite: ${fechaHora(respuesta.vence_at)}`
                              : null
                    }
                />
                <Fila
                    titulo="Resolución"
                    estado={<PlazoBadge sla={resolucion} />}
                    detalle={
                        resolucion.estado === 'pausada' &&
                        resolucion.restante_segundos !== null
                            ? `Esperando al usuario · quedan ${duracion(resolucion.restante_segundos)}`
                            : resolucion.vence_at
                              ? `Límite: ${fechaHora(resolucion.vence_at)}`
                              : null
                    }
                />
            </div>
        </div>
    );
}
