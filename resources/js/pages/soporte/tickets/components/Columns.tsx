// resources/js/pages/soporte/tickets/components/Columns.tsx
import { Link } from '@inertiajs/react';
import type { ColumnDef } from '@tanstack/react-table';
import { MessageSquare } from 'lucide-react';
import tickets from '@/routes/soporte/tickets';
import type { Tecnico, TicketResumen } from '../types';
import { AsignarMenu } from './AsignarMenu';
import { PlazoBadge } from './PlazoBadge';
import {
    AvatarPersona,
    EstadoBadge,
    Fecha,
    IconoCategoriaCaja,
    PrioridadBadge,
} from './badges';

/** Sin orden por columna: el servidor ordena (activos primero, luego por prioridad y fecha). */
/** Con `tecnicos`, quien reparte asigna desde la columna Responsable. */
export const getColumns = (
    esTi: boolean,
    tecnicos: Tecnico[] | null = null,
): ColumnDef<TicketResumen>[] => [
    {
        id: 'ticket',
        header: 'Ticket',
        cell: ({ row }) => {
            const t = row.original;
            return (
                <Link
                    href={tickets.show(t.id)}
                    className="group flex max-w-[30rem] items-center gap-3"
                    prefetch
                >
                    <IconoCategoriaCaja icono={t.categoria_icono} />
                    <div className="min-w-0">
                        <div
                            className="truncate font-medium group-hover:text-primary"
                            title={t.titulo}
                        >
                            {t.titulo}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                            <span className="rounded bg-muted px-1.5 py-px font-mono text-[11px] font-medium text-foreground/80">
                                {t.codigo}
                            </span>
                            <span className="truncate">{t.categoria}</span>
                            {!!t.respuestas_count && (
                                <span
                                    className="inline-flex items-center gap-0.5"
                                    title={`${t.respuestas_count} respuestas`}
                                >
                                    <MessageSquare className="size-3" />
                                    {t.respuestas_count}
                                </span>
                            )}
                        </div>
                    </div>
                </Link>
            );
        },
    },
    {
        id: 'estado',
        header: 'Estado',
        cell: ({ row }) => (
            <div className="flex flex-col items-start gap-1">
                <EstadoBadge
                    estado={row.original.estado}
                    etiqueta={row.original.estado_etiqueta}
                />
                {row.original.sla.estado !== 'sin_plazo' &&
                    row.original.estado !== 'cerrado' && (
                        <PlazoBadge sla={row.original.sla} />
                    )}
            </div>
        ),
    },
    {
        id: 'prioridad',
        header: 'Prioridad',
        cell: ({ row }) => (
            <PrioridadBadge
                prioridad={row.original.prioridad}
                etiqueta={row.original.prioridad_etiqueta}
            />
        ),
    },
    ...(esTi
        ? ([
              {
                  id: 'creador',
                  header: 'Solicitante',
                  cell: ({ row }) => (
                      <div className="flex max-w-[13rem] items-center gap-2">
                          <AvatarPersona
                              nombre={row.original.creador}
                              className="size-7"
                          />
                          <div className="min-w-0">
                              <div className="truncate text-sm">
                                  {row.original.creador}
                              </div>
                              {row.original.sede && (
                                  <div className="truncate text-xs text-muted-foreground">
                                      {row.original.sede}
                                  </div>
                              )}
                          </div>
                      </div>
                  ),
              },
          ] satisfies ColumnDef<TicketResumen>[])
        : []),
    {
        id: 'asignado',
        header: 'Responsable',
        cell: ({ row }) => {
            const t = row.original;
            if (tecnicos && t.estado !== 'cerrado') {
                return (
                    <AsignarMenu
                        ticketId={t.id}
                        asignadoId={t.asignado_id}
                        asignado={t.asignado}
                        tecnicos={tecnicos}
                        variante="celda"
                    />
                );
            }

            return t.asignado ? (
                <div className="flex max-w-[12rem] items-center gap-2">
                    <AvatarPersona
                        nombre={t.asignado}
                        tono="ti"
                        className="size-7"
                    />
                    <span className="truncate text-sm">{t.asignado}</span>
                </div>
            ) : (
                <span className="inline-flex items-center rounded-md border border-dashed px-2 py-0.5 text-xs text-muted-foreground">
                    Sin asignar
                </span>
            );
        },
    },
    {
        id: 'actualizado',
        header: 'Última actividad',
        cell: ({ row }) => (
            <Fecha
                iso={row.original.updated_at}
                className="text-xs whitespace-nowrap text-muted-foreground"
            />
        ),
    },
];
