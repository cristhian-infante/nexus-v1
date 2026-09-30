// resources/js/pages/soporte/tickets/components/TicketMobileCard.tsx
import { Link } from '@inertiajs/react';
import { MessageSquare } from 'lucide-react';
import tickets from '@/routes/soporte/tickets';
import type { TicketResumen } from '../types';
import {
    AvatarPersona,
    EstadoBadge,
    Fecha,
    IconoCategoriaCaja,
    PrioridadBadge,
} from './badges';
import { PlazoBadge } from './PlazoBadge';

export function TicketMobileCard({ ticket }: { ticket: TicketResumen }) {
    return (
        <Link href={tickets.show(ticket.id)} className="flex items-start gap-3">
            <IconoCategoriaCaja
                icono={ticket.categoria_icono}
                className="size-10"
            />

            <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-muted px-1.5 py-px font-mono text-[11px] font-medium">
                        {ticket.codigo}
                    </span>
                    <EstadoBadge
                        estado={ticket.estado}
                        etiqueta={ticket.estado_etiqueta}
                    />
                </div>
                <div className="line-clamp-2 leading-snug font-medium">
                    {ticket.titulo}
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <PrioridadBadge
                        prioridad={ticket.prioridad}
                        etiqueta={ticket.prioridad_etiqueta}
                    />
                    {!!ticket.respuestas_count && (
                        <span className="inline-flex items-center gap-1">
                            <MessageSquare className="size-3" />
                            {ticket.respuestas_count}
                        </span>
                    )}
                    <Fecha iso={ticket.updated_at} />
                    {ticket.sla.estado !== 'sin_plazo' &&
                        ticket.estado !== 'cerrado' && (
                            <PlazoBadge sla={ticket.sla} />
                        )}
                </div>
                <div className="flex items-center gap-1.5 text-xs">
                    {ticket.asignado ? (
                        <>
                            <AvatarPersona
                                nombre={ticket.asignado}
                                tono="ti"
                                className="size-5 text-[9px]"
                            />
                            <span className="truncate">{ticket.asignado}</span>
                        </>
                    ) : (
                        <span className="text-muted-foreground">
                            Sin asignar
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
}
