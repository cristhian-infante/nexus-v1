// resources/js/pages/soporte/solicitudes/Index.tsx
import { Head, Link } from '@inertiajs/react';
import type { ColumnDef } from '@tanstack/react-table';
import { useMemo } from 'react';
import {
    ClipboardCheck,
    ClipboardList,
    FileText,
    Hand,
    type LucideIcon,
    Plus,
    Settings2,
} from 'lucide-react';
import { dashboard } from '@/routes';
import solicitudes from '@/routes/soporte/solicitudes';
import { usePermissions } from '@/hooks/use-permissions';
import { Button } from '@/components/ui/button';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import type { FilterConfig } from '@/types/filters';
import { cn } from '@/lib/utils';
import { AvatarPersona, Fecha } from '../tickets/components/badges';
import type { SolicitudFila, SolicitudesIndexProps } from './types';
import { EstadoSolicitudBadge } from './components/comunes';

const columnas = (esTi: boolean): ColumnDef<SolicitudFila>[] => [
    {
        id: 'solicitud',
        header: 'Solicitud',
        cell: ({ row }) => {
            const s = row.original;
            return (
                <Link
                    href={solicitudes.show(s.id)}
                    className="group flex max-w-[30rem] items-center gap-3"
                    prefetch
                >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <FileText className="size-[18px]" />
                    </span>
                    <div className="min-w-0">
                        <div className="truncate font-medium group-hover:text-primary">
                            {s.persona_nombre}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                            <span className="rounded bg-muted px-1.5 py-px font-mono text-[11px] font-medium text-foreground/80">
                                {s.codigo}
                            </span>
                            <span className="truncate" title={s.resumen}>
                                {s.resumen}
                            </span>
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
            <EstadoSolicitudBadge
                estado={row.original.estado}
                etiqueta={row.original.estado_etiqueta}
            />
        ),
    },
    {
        id: 'pendiente',
        header: 'Siguiente paso',
        cell: ({ row }) => {
            const s = row.original;
            const quien = s.aprobador_actual ?? s.tecnico;
            if (!quien) {
                return (
                    <span className="text-xs text-muted-foreground">
                        {s.estado === 'aprobada'
                            ? 'Espera que TI la tome'
                            : '—'}
                    </span>
                );
            }
            return (
                <div className="flex max-w-[13rem] items-center gap-2">
                    <AvatarPersona
                        nombre={quien}
                        tono={
                            s.tecnico && !s.aprobador_actual ? 'ti' : 'neutro'
                        }
                        className="size-7"
                    />
                    <div className="min-w-0">
                        <div className="truncate text-sm">{quien}</div>
                        <div className="text-[11px] text-muted-foreground">
                            {s.estado === 'pend_jefe'
                                ? 'Aprueba (jefe)'
                                : s.estado === 'pend_gerencia'
                                  ? 'Aprueba (gerente)'
                                  : 'Atiende (TI)'}
                        </div>
                    </div>
                </div>
            );
        },
    },
    ...(esTi
        ? ([
              {
                  id: 'solicitante',
                  header: 'Pidió',
                  cell: ({ row }) => (
                      <div className="max-w-[12rem]">
                          <div className="truncate text-sm">
                              {row.original.solicitante}
                          </div>
                          {row.original.area && (
                              <div className="truncate text-xs text-muted-foreground">
                                  {row.original.area}
                              </div>
                          )}
                      </div>
                  ),
              },
          ] satisfies ColumnDef<SolicitudFila>[])
        : []),
    {
        id: 'fecha',
        header: 'Enviada',
        cell: ({ row }) => (
            <Fecha
                iso={row.original.created_at}
                className="text-xs whitespace-nowrap text-muted-foreground"
            />
        ),
    },
];

export default function SolicitudesIndex({
    solicitudes: paginacion,
    vista,
    search,
    filters,
    esTi,
    resumen,
    estados,
}: SolicitudesIndexProps) {
    const { can } = usePermissions();
    const columns = useMemo(() => columnas(esTi), [esTi]);

    const bandejas: {
        clave: SolicitudesIndexProps['vista'];
        titulo: string;
        valor: number | null;
        icono: LucideIcon;
        color: string;
    }[] = [
        {
            clave: 'por_aprobar',
            titulo: 'Por aprobar',
            valor: resumen.por_aprobar,
            icono: ClipboardCheck,
            color: 'text-amber-600 bg-amber-500/10',
        },
        {
            clave: 'mias',
            titulo: 'Mis solicitudes',
            valor: resumen.mias_activas,
            icono: FileText,
            color: 'text-sky-600 bg-sky-500/10',
        },
        ...(esTi
            ? [
                  {
                      clave: 'ti' as const,
                      titulo: 'Por atender',
                      valor: resumen.ti_sin_tomar,
                      icono: ClipboardList,
                      color: 'text-indigo-600 bg-indigo-500/10',
                  },
                  {
                      clave: 'todas' as const,
                      titulo: 'Todas',
                      valor: null,
                      icono: Hand,
                      color: 'text-slate-600 bg-slate-500/10',
                  },
              ]
            : []),
    ];

    const filterFields: FilterConfig[] = [
        {
            key: 'estado',
            label: 'Estado',
            type: 'multiselect',
            options: estados,
            placeholder: 'Todos',
        },
    ];

    return (
        <>
            <Head title="Solicitudes" />
            <div className="flex h-full flex-1 flex-col gap-5 overflow-x-auto rounded-xl p-4 md:p-6">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                            Mesa de ayuda
                        </p>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Solicitudes de accesos y equipos
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Correo, SIGA, SAP, cuentas de IA y equipos. Aprueban
                            el jefe y el gerente del área; luego atiende TI.
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        {can('soporte.solicitudes.configurar') && (
                            <Button variant="outline" asChild>
                                <Link href={solicitudes.areas.index()}>
                                    <Settings2 className="mr-1.5 h-4 w-4" />
                                    Áreas y aprobadores
                                </Link>
                            </Button>
                        )}
                        {can('soporte.solicitudes.crear') && (
                            <Button asChild className="shadow-sm">
                                <Link href={solicitudes.create()}>
                                    <Plus className="mr-1.5 h-4 w-4" />
                                    Nueva solicitud
                                </Link>
                            </Button>
                        )}
                    </div>
                </div>

                <div
                    className={cn(
                        'grid grid-cols-2 gap-3',
                        esTi ? 'xl:grid-cols-4' : 'lg:max-w-2xl',
                    )}
                >
                    {bandejas.map((b) => {
                        const Icono = b.icono;
                        const activa = vista === b.clave;
                        return (
                            <Link
                                key={b.clave}
                                href={solicitudes.index({
                                    query: { vista: b.clave },
                                })}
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
                                <div className="flex min-w-0 items-baseline gap-2">
                                    {b.valor !== null && (
                                        <span className="text-2xl leading-none font-bold tabular-nums">
                                            {b.valor}
                                        </span>
                                    )}
                                    <span className="truncate text-sm font-medium">
                                        {b.titulo}
                                    </span>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                <DataTableWithPagination
                    key={vista}
                    columns={columns}
                    pagination={paginacion}
                    search={search}
                    searchPlaceholder="Buscar por código (RQ-12), persona o quién la pidió…"
                    emptyMessage={
                        vista === 'por_aprobar'
                            ? 'No tienes solicitudes por aprobar'
                            : 'No hay solicitudes'
                    }
                    filters={filterFields}
                    initialFilters={{ ...filters, vista }}
                    showFilters
                    filtersTitle="Filtros"
                    filtersCompact
                    only={[
                        'solicitudes',
                        'search',
                        'filters',
                        'resumen',
                        'vista',
                    ]}
                />
            </div>
        </>
    );
}

SolicitudesIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Mesa de ayuda', href: '#' },
        { title: 'Solicitudes', href: solicitudes.index() },
    ],
};
