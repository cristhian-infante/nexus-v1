// resources/js/pages/software/licencias/trashed/Index.tsx
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, RotateCw, Trash2 } from 'lucide-react';
import type { ColumnDef } from '@tanstack/react-table';
import { dashboard } from '@/routes';
import licencias from '@/routes/licencias';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { usePermissions } from '@/hooks/use-permissions';
import { Button } from '@/components/ui/button';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import type { PaginatedResponse } from '@/types/pagination';
import type { Licencia } from '../types';
import { nombreSoftware } from '../components/Columns';
import { useLicenciaActions } from '../hooks/use-licencia-actions';

interface Props {
    licencias: PaginatedResponse<Licencia>;
    search?: string;
}

function AccionesPapelera({ licencia }: { licencia: Licencia }) {
    const { can } = usePermissions();
    const { restaurar, eliminarDefinitivo } = useLicenciaActions(licencia);
    return (
        <div className="flex justify-end gap-1">
            {can('inventario.licencias.restaurar') && (
                <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={restaurar} title="Restaurar">
                    <RotateCw className="h-4 w-4" />
                </Button>
            )}
            {can('inventario.licencias.eliminar-definitivo') && (
                <Button variant="outline" size="sm" className="h-8 w-8 p-0 text-red-600" onClick={eliminarDefinitivo} title="Eliminar definitivamente">
                    <Trash2 className="h-4 w-4" />
                </Button>
            )}
        </div>
    );
}

const Eliminado = ({ l }: { l: Licencia }) => (
    <div className="text-xs text-muted-foreground">
        <div>@{l.eliminador?.name ?? 'Sistema'}</div>
        {l.deleted_at && <div>{new Date(l.deleted_at).toLocaleString('es-PE')}</div>}
    </div>
);

const columns: ColumnDef<Licencia>[] = [
    { id: 'software', header: 'Software', cell: ({ row }) => <span className="font-medium">{nombreSoftware(row.original)}</span> },
    { id: 'puestos', header: 'Puestos', cell: ({ row }) => row.original.cantidad_puestos },
    { id: 'proveedor', header: 'Proveedor', cell: ({ row }) => row.original.proveedor ?? '-' },
    { id: 'eliminado', header: 'Eliminado', cell: ({ row }) => <Eliminado l={row.original} /> },
    { id: 'actions', header: '', cell: ({ row }) => <AccionesPapelera licencia={row.original} /> },
];

export default function LicenciasPapelera({ licencias: paginacion, search }: Props) {
    usePermissionGuard();

    return (
        <>
            <Head title="Papelera - Licencias" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center gap-3">
                    <Link href={licencias.index()}>
                        <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Volver">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold">Papelera</h1>
                        <p className="text-muted-foreground">Licencias eliminadas</p>
                    </div>
                </div>

                <DataTableWithPagination
                    columns={columns}
                    pagination={paginacion}
                    search={search}
                    searchPlaceholder="Buscar en papelera..."
                    emptyMessage="No hay licencias en la papelera"
                    only={['licencias', 'search']}
                    renderCard={(l) => (
                        <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                                <div className="truncate text-sm font-semibold">{nombreSoftware(l)}</div>
                                <Eliminado l={l} />
                            </div>
                            <AccionesPapelera licencia={l} />
                        </div>
                    )}
                />
            </div>
        </>
    );
}

LicenciasPapelera.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Software', href: '#' },
        { title: 'Licencias', href: licencias.index() },
        { title: 'Papelera' },
    ],
};
