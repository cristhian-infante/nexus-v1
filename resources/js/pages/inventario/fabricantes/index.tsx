// resources/js/pages/inventario/fabricantes/index.tsx
import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { Fabricante } from './types/types';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { PaginatedResponse } from '@/types/pagination';
import FabricanteFormDialog from './components/FabricanteFormDialog';
import { useState } from 'react';
import { TipoActivo } from './types/types';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { useServerTable } from '@/hooks/use-server-table';
import { useIsMobile } from '@/hooks/use-mobile';
import { MobilePageWrapper } from '@/components/shared/MobilePageWrapper';
import { useMobileList } from '@/hooks/use-mobile-list';
import { FabricanteMobileCard } from './components/FabricanteMobileCard';
import { Column } from './components/columns';
import { MobileFab } from './components/MobileFab';

interface Props {
    fabricantes: PaginatedResponse<Fabricante>;
    countDeleted: number;
    tipoActivos: TipoActivo[];
    search?: string;
}

export default function Fabricantes({ fabricantes, countDeleted, tipoActivos, search }: Props) {
    usePermissionGuard();
    const { can } = usePermissions();
    const [createOpen, setCreateOpen] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);
    const [dialogKey, setDialogKey] = useState(0);
    const isMobile = useIsMobile();

    const handleRefresh = () => {
        setRefreshKey(prev => prev + 1);
    };

    const openCreateDialog = () => {
        setDialogKey(prev => prev + 1);
        setCreateOpen(true);
    };

    // Hook para desktop
    const { searchTerm, handleSearch, handlePageChange } = useServerTable({
        path: fabricantes.path,
        search,
        only: ['fabricantes', 'search'],
    });

    // Hook para mobile
    const mobileList = useMobileList({
        path: fabricantes.path,
        search,
        only: ['fabricantes', 'search'],
    });

    const renderDesktopActions = () => {
        return (
            <div className="hidden md:flex items-center gap-2">
                {can('inventario.fabricantes.ver-papelera') && countDeleted > 0 && (
                    <Link href={inventario.fabricantes.trashed()}>
                        <Button variant="outline">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Papelera ({countDeleted})
                        </Button>
                    </Link>
                )}
                {can('inventario.fabricantes.crear') && (
                    <Button onClick={openCreateDialog}>
                        <Plus className="mr-2 h-4 w-4" />
                        Nuevo Fabricante
                    </Button>
                )}
            </div>
        );
    };

    return (
        <>
            <Head title="Fabricantes" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-hidden rounded-xl p-4">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Fabricantes</h1>
                        <p className="text-muted-foreground">
                            Administra los fabricantes de tu inventario
                        </p>
                    </div>
                    {renderDesktopActions()}
                </div>

                <MobilePageWrapper
                    data={fabricantes.data}
                    searchTerm={mobileList.searchTerm}
                    onSearchChange={mobileList.handleSearch}
                    onPageChange={mobileList.handlePageChange}
                    currentPage={fabricantes.current_page}
                    lastPage={fabricantes.last_page}
                    renderItem={(fabricante) => (
                        <FabricanteMobileCard fabricante={fabricante} />
                    )}
                    searchPlaceholder="Buscar fabricantes..."
                    emptyMessage="No se encontraron fabricantes"
                    desktopComponent={
                        <DataTableWithPagination
                            columns={Column({ onUpdate: handleRefresh })}
                            pagination={fabricantes}
                            search={search}
                            searchPlaceholder="Buscar fabricantes..."
                            emptyMessage="No se encontraron fabricantes"
                        />
                    }
                />
            </div>

            {isMobile && (
                <MobileFab
                    countDeleted={countDeleted}
                    canViewTrash={can('inventario.fabricantes.ver-papelera')}
                    canCreate={can('inventario.fabricantes.crear')}
                    onCreateClick={openCreateDialog}
                />
            )}

            <FabricanteFormDialog
                key={dialogKey}
                open={createOpen}
                onOpenChange={setCreateOpen}
                onSuccess={handleRefresh}
            />
        </>
    );
}

Fabricantes.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: "#" },
        { title: 'Fabricantes', href: inventario.fabricantes.index() },
    ],
};