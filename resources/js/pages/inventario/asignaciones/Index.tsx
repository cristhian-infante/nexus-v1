// resources/js/pages/inventario/asignaciones/index.tsx
import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { usePermissions } from '@/hooks/use-permissions';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { PaginatedResponse } from '@/types/pagination';
import { Asignacion } from './types';
import { MobilePageWrapper } from '@/components/shared/MobilePageWrapper';
import { useMobileList } from '@/hooks/use-mobile-list';
import { useIsMobile } from '@/hooks/use-mobile';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { Column } from './components/columns';
import { AsignacionMobileCard } from './components/AsignacionMobileCard';
import { MobileFab } from './components/MobileFab';

interface Props {
    asignaciones: PaginatedResponse<Asignacion>;
    countDeleted: number;
    search?: string;
}

export default function AsignacionesIndex({
    asignaciones,
    countDeleted,
    search,
}: Props) {
    usePermissionGuard();
    const { can } = usePermissions();
    const isMobile = useIsMobile();
    const [refreshKey, setRefreshKey] = useState(0);

    const mobileList = useMobileList({
        path: asignaciones.path,
        search,
        only: ['asignaciones', 'search'],
    });

    const handleRefresh = () => setRefreshKey((prev) => prev + 1);

    return (
        <>
            <Head title="Asignaciones" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Asignaciones</h1>
                        <p className="text-muted-foreground">
                            Administra las asignaciones de equipos
                        </p>
                    </div>
                    <div className="hidden md:flex items-center gap-2">
                        {can('inventario.asignaciones.asignar') && (
                            <Link href={inventario.asignaciones.create()}>
                                <Button>
                                    <Plus className="mr-2 h-4 w-4" />
                                    Nueva Asignación
                                </Button>
                            </Link>
                        )}
                        {can('inventario.asignaciones.ver-papelera') &&
                            countDeleted > 0 && (
                                <Link href={inventario.asignaciones.trashed()}>
                                    <Button variant="outline">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Papelera ({countDeleted})
                                    </Button>
                                </Link>
                            )}
                    </div>
                </div>

                <div className="p-6">
                    <MobilePageWrapper
                        data={asignaciones.data}
                        searchTerm={mobileList.searchTerm}
                        onSearchChange={mobileList.handleSearch}
                        onPageChange={mobileList.handlePageChange}
                        currentPage={asignaciones.current_page}
                        lastPage={asignaciones.last_page}
                        renderItem={(asignacion) => (
                            <AsignacionMobileCard
                                asignacion={asignacion}
                                onUpdate={handleRefresh}
                            />
                        )}
                        searchPlaceholder="Buscar asignaciones..."
                        emptyMessage="No se encontraron asignaciones"
                        desktopComponent={
                            <DataTableWithPagination
                                key={refreshKey}
                                columns={Column({ onUpdate: handleRefresh })}
                                pagination={asignaciones}
                                search={search}
                                searchPlaceholder="Buscar asignaciones..."
                                emptyMessage="No se encontraron asignaciones"
                            />
                        }
                    />
                </div>
            </div>

            {/* ✅ FAB móvil */}
            {isMobile && (
                <MobileFab
                    countDeleted={countDeleted}
                    canViewTrash={can('inventario.asignaciones.ver-papelera')}
                    canCreate={can('inventario.asignaciones.asignar')}
                />
            )}
        </>
    );
}

AsignacionesIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Asignaciones', href: inventario.asignaciones.index() },
    ],
};