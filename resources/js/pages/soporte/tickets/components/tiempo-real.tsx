// resources/js/pages/soporte/tickets/components/tiempo-real.tsx
import { usePage } from '@inertiajs/react';
import { toast } from 'sonner';
import { useTiempoReal } from '@/hooks/use-tiempo-real';
import type { Auth } from '@/types/auth';
import { cn } from '@/lib/utils';

/** Lo que envía App\Events\TicketActualizado: solo el aviso, nunca el contenido. */
export type AvisoTicket = {
    ticket_id: number;
    codigo: string;
    accion:
        | 'creado'
        | 'gestionado'
        | 'tomado'
        | 'asignado'
        | 'comentado'
        | 'nota_interna'
        | 'confirmado'
        | 'reabierto';
    actor_id: number | null;
    actor: string | null;
};

const EVENTO = 'ticket.actualizado';

const describir = (aviso: AvisoTicket): string => {
    const quien = aviso.actor ?? 'El sistema';
    switch (aviso.accion) {
        case 'creado':
            return `${quien} registró el ticket ${aviso.codigo}`;
        case 'comentado':
            return `${quien} respondió en ${aviso.codigo}`;
        case 'nota_interna':
            return `${quien} agregó una nota interna en ${aviso.codigo}`;
        case 'asignado':
            return `${quien} cambió el responsable de ${aviso.codigo}`;
        case 'tomado':
            return `${quien} tomó el ticket ${aviso.codigo}`;
        case 'confirmado':
            return `${quien} confirmó la solución de ${aviso.codigo}`;
        case 'reabierto':
            return `${quien} reabrió el ticket ${aviso.codigo}`;
        default:
            return `${quien} actualizó el ticket ${aviso.codigo}`;
    }
};

const useUsuarioId = () => usePage<{ auth: Auth }>().props.auth.user.id;

/** Detalle de un ticket: se refresca cuando otra persona lo cambia o comenta. */
export function useTicketEnVivo(
    ticketId: number,
    verNotasInternas: boolean,
): boolean {
    const yo = useUsuarioId();

    return useTiempoReal<AvisoTicket>({
        canales: [
            `tickets.${ticketId}`,
            ...(verNotasInternas ? [`tickets.${ticketId}.ti`] : []),
        ],
        evento: EVENTO,
        recargar: ['ticket', 'comentarios', 'historial', 'puede', 'tecnicos'],
        alRecibir: (aviso) => {
            // Lo que hace uno mismo ya se ve al guardar
            if (aviso.actor_id === yo) {
                return false;
            }
            toast.info(describir(aviso));
        },
    });
}

/** Bandeja: TI escucha todos los tickets; el resto, solo los suyos. */
export function useBandejaEnVivo(esTi: boolean): boolean {
    const yo = useUsuarioId();

    return useTiempoReal<AvisoTicket>({
        canales: [esTi ? 'soporte.tickets' : `App.Models.User.${yo}`],
        evento: EVENTO,
        recargar: ['tickets', 'resumen'],
        alRecibir: (aviso) => {
            if (aviso.actor_id === yo) {
                return false;
            }
            // Avisos que merecen interrumpir: un ticket nuevo para TI; una novedad en el suyo para quien reportó
            if (esTi ? aviso.accion === 'creado' : aviso.accion !== 'creado') {
                toast.info(describir(aviso));
            }
        },
    });
}

/** Indicador discreto de que la pantalla se actualiza sola. */
export function IndicadorEnVivo({
    conectado,
    className,
}: {
    conectado: boolean;
    className?: string;
}) {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 text-xs text-muted-foreground',
                className,
            )}
            title={
                conectado
                    ? 'Los cambios aparecen al instante'
                    : 'Sin conexión en vivo: se actualiza cada 10 segundos'
            }
        >
            <span className="relative flex size-2">
                {conectado && (
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span
                    className={cn(
                        'relative inline-flex size-2 rounded-full',
                        conectado ? 'bg-emerald-500' : 'bg-muted-foreground/40',
                    )}
                />
            </span>
            {conectado ? 'En vivo' : 'Actualización automática'}
        </span>
    );
}
