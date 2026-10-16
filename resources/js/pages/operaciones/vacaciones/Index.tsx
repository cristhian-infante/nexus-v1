// resources/js/pages/operaciones/vacaciones/Index.tsx
// Registro de vacaciones de todos los colaboradores (operaciones.vacaciones.ver).
import { Head, Link } from '@inertiajs/react';
import type { ColumnDef } from '@tanstack/react-table';
import { FileCheck2, FileClock, Paperclip, Plus } from 'lucide-react';
import { useState } from 'react';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { dashboard } from '@/routes';
import vacaciones from '@/routes/operaciones/vacaciones';
import type { FilterConfig } from '@/types/filters';
import { EstadoVacacionBadge, fechaCorta } from './components/comunes';
import { RegistrarVacacionDialog } from './components/RegistrarVacacionDialog';
import type { VacacionFila, VacacionesIndexProps } from './types';

const columnas: ColumnDef<VacacionFila>[] = [
    {
        id: 'codigo',
        header: 'Código',
        cell: ({ row }) => (
            <Link
                href={vacaciones.show(row.original.id)}
                className="font-semibold whitespace-nowrap hover:text-primary hover:underline"
                prefetch
            >
                Vacaciones {row.original.codigo}
            </Link>
        ),
    },
    {
        id: 'estado',
        header: 'Estado',
        cell: ({ row }) => (
            <EstadoVacacionBadge
                estado={row.original.estado}
                etiqueta={row.original.estado_etiqueta}
            />
        ),
    },
    {
        id: 'colaborador',
        header: 'Nombres y apellidos',
        cell: ({ row }) => (
            <div className="max-w-[14rem]">
                <div className="truncate text-sm">
                    {row.original.colaborador ?? '—'}
                </div>
                {row.original.documento && (
                    <div className="text-xs text-muted-foreground">
                        {row.original.documento}
                    </div>
                )}
            </div>
        ),
    },
    {
        id: 'inicio',
        header: 'Inicio',
        cell: ({ row }) => (
            <span className="whitespace-nowrap">
                {fechaCorta(row.original.fecha_inicio)}
            </span>
        ),
    },
    {
        id: 'fin',
        header: 'Fin',
        cell: ({ row }) => (
            <span className="whitespace-nowrap">
                {fechaCorta(row.original.fecha_fin)}
            </span>
        ),
    },
    {
        id: 'dias',
        header: 'Días',
        cell: ({ row }) => (
            <span className="tabular-nums">{row.original.dias}</span>
        ),
    },
    {
        id: 'observaciones',
        header: 'Observaciones',
        cell: ({ row }) => (
            <span
                className="block max-w-[12rem] truncate text-sm"
                title={row.original.observaciones ?? undefined}
            >
                {row.original.observaciones ?? ''}
            </span>
        ),
    },
    {
        id: 'formato',
        header: 'Formato',
        cell: ({ row }) =>
            row.original.tiene_formato ? (
                <Paperclip
                    className="size-4 text-muted-foreground"
                    aria-label="Con formato"
                />
            ) : null,
    },
    {
        id: 'creador',
        header: 'Registrado por',
        cell: ({ row }) => (
            <span className="text-sm whitespace-nowrap text-muted-foreground">
                {row.original.creador ?? '—'}
            </span>
        ),
    },
];

function tarjeta(vacacion: VacacionFila) {
    return (
        <Link
            href={vacaciones.show(vacacion.id)}
            className="block space-y-1.5 rounded-lg border p-3 text-sm"
        >
            <div className="flex items-center justify-between gap-2">
                <span className="font-semibold">
                    Vacaciones {vacacion.codigo}
                </span>
                <EstadoVacacionBadge
                    estado={vacacion.estado}
                    etiqueta={vacacion.estado_etiqueta}
                />
            </div>
            <p>{vacacion.colaborador}</p>
            <p className="text-muted-foreground">
                {fechaCorta(vacacion.fecha_inicio)} –{' '}
                {fechaCorta(vacacion.fecha_fin)} · {vacacion.dias}{' '}
                {vacacion.dias === 1 ? 'día' : 'días'}
            </p>
        </Link>
    );
}

export default function VacacionesIndex({
    vacaciones: paginacion,
    search,
    filters,
    estados,
    porRevisar,
    colaboradores,
}: VacacionesIndexProps) {
    const { can } = usePermissions();
    const [registrando, setRegistrando] = useState(false);

    const filtros: FilterConfig[] = [
        {
            key: 'estado',
            label: 'Estado',
            type: 'multiselect',
            options: estados,
        },
    ];

    return (
        <>
            <Head title="Vacaciones" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-hidden rounded-xl p-4 md:p-6">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Vacaciones</h1>
                        <p className="text-muted-foreground">
                            Registro de vacaciones de los colaboradores
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        {porRevisar > 0 && (
                            <Link
                                href={vacaciones.index({
                                    query: { estado: 'por_revisar' },
                                })}
                                className="inline-flex items-center gap-2 rounded-md border border-violet-200 bg-violet-50 px-3 py-2 text-sm font-medium text-violet-700 hover:bg-violet-100 dark:border-violet-900 dark:bg-violet-950/40 dark:text-violet-300"
                            >
                                <FileClock className="size-4" />
                                {porRevisar} por revisar
                            </Link>
                        )}
                        <Link href={vacaciones.mias()}>
                            <Button variant="outline">
                                <FileCheck2 className="mr-2 size-4" />
                                Mis vacaciones
                            </Button>
                        </Link>
                        {can('operaciones.vacaciones.crear') && (
                            <Button onClick={() => setRegistrando(true)}>
                                <Plus className="mr-2 size-4" />
                                Registrar vacaciones
                            </Button>
                        )}
                    </div>
                </div>

                <DataTableWithPagination
                    columns={columnas}
                    pagination={paginacion}
                    search={search}
                    searchPlaceholder="Buscar por código, nombre o DNI..."
                    emptyMessage="No hay vacaciones registradas"
                    filters={filtros}
                    initialFilters={filters}
                    showFilters
                    filtersTitle="Filtros"
                    filtersCompact
                    only={['vacaciones', 'filters', 'search']}
                    renderCard={tarjeta}
                />
            </div>

            <RegistrarVacacionDialog
                open={registrando}
                onOpenChange={setRegistrando}
                colaboradores={colaboradores}
            />
        </>
    );
}

VacacionesIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Operaciones', href: '#' },
        { title: 'Vacaciones', href: vacaciones.index() },
    ],
};
