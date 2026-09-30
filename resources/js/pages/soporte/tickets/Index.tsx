// resources/js/pages/soporte/tickets/Index.tsx
import { Head, Link } from '@inertiajs/react';
import { useMemo } from 'react';
import {
    CircleCheckBig,
    Inbox,
    type LucideIcon,
    Plus,
    UserCheck,
    UserX,
    AlarmClock,
} from 'lucide-react';
import { dashboard } from '@/routes';
import tickets from '@/routes/soporte/tickets';
import { usePermissions } from '@/hooks/use-permissions';
import { Button } from '@/components/ui/button';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import type { FilterConfig } from '@/types/filters';
import { cn } from '@/lib/utils';
import type { TicketResumen, TicketsIndexProps } from './types';
import { getColumns } from './components/Columns';
import { TicketMobileCard } from './components/TicketMobileCard';
import { IndicadorEnVivo, useBandejaEnVivo } from './components/tiempo-real';

const renderCard = (t: TicketResumen) => <TicketMobileCard ticket={t} />;

type Bandeja = {
    clave: string;
    titulo: string;
    ayuda: string;
    valor: number;
    icono: LucideIcon;
    color: string;
    query: { vista?: string; estado?: string[] };
};

const comoLista = (valor: unknown): string[] =>
    Array.isArray(valor) ? valor.map(String) : valor ? [String(valor)] : [];
const mismaLista = (a: string[], b: string[]) =>
    JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());

export default function TicketsIndex({
    tickets: paginacion,
    search,
    filters,
    esTi,
    resumen,
    estados,
    prioridades,
    grupos,
    puedeRepartir,
    tecnicos,
}: TicketsIndexProps) {
    const { can } = usePermissions();
    const columns = useMemo(
        () => getColumns(esTi, puedeRepartir ? tecnicos : null),
        [esTi, puedeRepartir, tecnicos],
    );
    const enVivo = useBandejaEnVivo(esTi);

    // La bandeja (vista) la eligen las tarjetas; el panel de filtros afina dentro de ella
    const filterFields: FilterConfig[] = [
        {
            key: 'estado',
            label: 'Estado',
            type: 'multiselect',
            options: [
                { value: 'activos', label: 'En atención (todos)' },
                ...estados,
            ],
            placeholder: 'Todos',
        },
        {
            key: 'prioridad',
            label: 'Prioridad',
            type: 'multiselect',
            options: prioridades,
            placeholder: 'Todas',
        },
        ...(esTi
            ? ([
                  {
                      key: 'grupo',
                      label: 'Tipo',
                      type: 'multiselect',
                      options: grupos,
                      placeholder: 'Soporte y apps',
                  },
              ] satisfies FilterConfig[])
            : []),
    ];

    const bandejas: Bandeja[] = [
        {
            clave: 'activos',
            titulo: 'En atención',
            ayuda: esTi ? 'Todos los tickets abiertos' : 'Tus tickets abiertos',
            valor: resumen.activos,
            icono: Inbox,
            color: 'text-sky-600 bg-sky-500/10',
            query: { estado: ['activos'] },
        },
        ...(esTi
            ? [
                  {
                      clave: 'asignados',
                      titulo: 'Asignados a mí',
                      ayuda: 'Pendientes de tu atención',
                      valor: resumen.asignados ?? 0,
                      icono: UserCheck,
                      color: 'text-indigo-600 bg-indigo-500/10',
                      query: { vista: 'asignados', estado: ['activos'] },
                  },
                  {
                      clave: 'sin_asignar',
                      titulo: 'Sin asignar',
                      ayuda: 'Esperan un responsable',
                      valor: resumen.sin_asignar ?? 0,
                      icono: UserX,
                      color: 'text-amber-600 bg-amber-500/10',
                      query: { vista: 'sin_asignar' },
                  },
                  {
                      clave: 'vencidos',
                      titulo: 'Vencidos',
                      ayuda: 'Pasaron su plazo de resolución',
                      valor: resumen.vencidos ?? 0,
                      icono: AlarmClock,
                      color: 'text-red-600 bg-red-500/10',
                      query: { vista: 'vencidos' },
                  },
              ]
            : []),
        {
            clave: 'por_confirmar',
            titulo: 'Por confirmar',
            ayuda: 'Resueltos que esperan tu visto bueno',
            valor: resumen.resueltos_por_confirmar,
            icono: CircleCheckBig,
            color: 'text-emerald-600 bg-emerald-500/10',
            query: { vista: 'reportados', estado: ['resuelto'] },
        },
    ];

    const esActiva = (b: Bandeja) =>
        (filters.vista || undefined) === b.query.vista &&
        mismaLista(comoLista(filters.estado), b.query.estado ?? []);
    const hayBandeja = bandejas.some(esActiva);

    return (
        <>
            <Head title="Tickets" />
            <div className="flex h-full flex-1 flex-col gap-5 overflow-x-auto rounded-xl p-4 md:p-6">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                            Mesa de ayuda
                        </p>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {esTi ? 'Bandeja de tickets' : 'Mis tickets'}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {esTi
                                ? 'Solicitudes de soporte técnico, SIGA y aplicaciones de toda la empresa.'
                                : 'Reporta un problema y sigue su atención en un solo lugar.'}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <IndicadorEnVivo conectado={enVivo} className="mr-2" />
                        {hayBandeja && (
                            <Button variant="ghost" size="sm" asChild>
                                <Link href={tickets.index()}>Ver todos</Link>
                            </Button>
                        )}
                        {can('soporte.tickets.crear') && (
                            <Button asChild className="shadow-sm">
                                <Link href={tickets.create()}>
                                    <Plus className="mr-1.5 h-4 w-4" />
                                    Nuevo ticket
                                </Link>
                            </Button>
                        )}
                    </div>
                </div>

                <div
                    className={cn(
                        'grid grid-cols-2 gap-3',
                        esTi ? 'sm:grid-cols-3 xl:grid-cols-5' : 'lg:max-w-2xl',
                    )}
                >
                    {bandejas.map((b) => {
                        const activa = esActiva(b);
                        const Icono = b.icono;
                        return (
                            <Link
                                key={b.clave}
                                // Una segunda pulsación sobre la bandeja activa vuelve a "todos"
                                href={
                                    activa
                                        ? tickets.index()
                                        : tickets.index({ query: b.query })
                                }
                                className={cn(
                                    'flex items-center gap-3 rounded-xl border bg-card p-4 shadow-xs transition',
                                    activa
                                        ? 'border-primary ring-2 ring-primary/15'
                                        : 'hover:border-primary/40 hover:shadow-sm',
                                )}
                            >
                                <span
                                    className={cn(
                                        'flex size-10 shrink-0 items-center justify-center rounded-lg',
                                        b.color,
                                    )}
                                >
                                    <Icono className="size-5" />
                                </span>
                                <div className="min-w-0">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-2xl leading-none font-bold tabular-nums">
                                            {b.valor}
                                        </span>
                                        <span className="truncate text-sm font-medium">
                                            {b.titulo}
                                        </span>
                                    </div>
                                    <p className="mt-1 hidden truncate text-xs text-muted-foreground sm:block">
                                        {b.ayuda}
                                    </p>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                <DataTableWithPagination
                    columns={columns}
                    pagination={paginacion}
                    search={search}
                    searchPlaceholder={
                        esTi
                            ? 'Buscar por código (TK-12), título o solicitante…'
                            : 'Buscar por código o título…'
                    }
                    emptyMessage={
                        esTi
                            ? 'No hay tickets con estos filtros'
                            : 'Aún no has reportado ningún problema'
                    }
                    filters={filterFields}
                    initialFilters={filters}
                    showFilters
                    filtersTitle="Filtros"
                    filtersCompact
                    only={['tickets', 'search', 'filters', 'resumen']}
                    renderCard={renderCard}
                />
            </div>
        </>
    );
}

TicketsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Mesa de ayuda', href: '#' },
        { title: 'Tickets', href: tickets.index() },
    ],
};
