// resources/js/pages/inventario/sistemas-operativos/index.tsx

import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { SistemaOperativo } from './types/types';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { PaginatedResponse } from '@/types/pagination';
import { useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { MobilePageWrapper } from '@/components/shared/MobilePageWrapper';
import { useMobileList } from '@/hooks/use-mobile-list';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { Column } from './components/Columns';
import SistemasOperativosFormDialog from './components/SistemasOperativosFormDialog';
import { SistemaOperativoMobileCard } from './components/SistemaOperativoMobileCard';
import { MobileFab } from './components/MobileFab';

interface Props {
    sistemasOperativos: PaginatedResponse<SistemaOperativo>;
    countDeleted: number;
    search?: string;
}

export default function SistemasOperativos({ sistemasOperativos, countDeleted, search }: Props) {
    usePermissionGuard();
    const { can } = usePermissions();
    const isMobile = useIsMobile();

    const [createOpen, setCreateOpen] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);
    const [dialogKey, setDialogKey] = useState(0);

    const handleRefresh = () => setRefreshKey((prev) => prev + 1);

    const openCreateDialog = () => {
        setDialogKey((prev) => prev + 1);
        setCreateOpen(true);
    };

    // Hook para mobile
    const mobileList = useMobileList({
        path: sistemasOperativos.path,
        search,
        only: ['sistemasOperativos', 'search'],
    });

    return (
        <>
            <Head title="Sistemas Operativos" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Header */}
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Sistemas Operativos</h1>
                        <p className="text-muted-foreground">
                            Administra los sistemas operativos de tu inventario
                        </p>
                    </div>

                    {/* Acciones desktop */}
                    <div className="hidden md:flex items-center gap-2">
                        {can('inventario.sistemas-operativos.ver-papelera') && countDeleted > 0 && (
                            <Link href={inventario.sistemasOperativos.trashed()}>
                                <Button variant="outline">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Papelera ({countDeleted})
                                </Button>
                            </Link>
                        )}
                        {can('inventario.sistemas-operativos.crear') && (
                            <Button onClick={openCreateDialog}>
                                <Plus className="mr-2 h-4 w-4" />
                                Nuevo Sistema Operativo
                            </Button>
                        )}
                    </div>
                </div>

                <MobilePageWrapper
                    data={sistemasOperativos.data}
                    searchTerm={mobileList.searchTerm}
                    onSearchChange={mobileList.handleSearch}
                    onPageChange={mobileList.handlePageChange}
                    currentPage={sistemasOperativos.current_page}
                    lastPage={sistemasOperativos.last_page}
                    renderItem={(so) => (
                        <SistemaOperativoMobileCard
                            sistemaOperativo={so}
                            onUpdate={handleRefresh}
                        />
                    )}
                    searchPlaceholder="Buscar sistemas operativos..."
                    emptyMessage="No se encontraron sistemas operativos"
                    desktopComponent={
                        <DataTableWithPagination
                            key={refreshKey}
                            columns={Column({ onUpdate: handleRefresh })}
                            pagination={sistemasOperativos}
                            search={search}
                            searchPlaceholder="Buscar sistemas operativos..."
                            emptyMessage="No se encontraron sistemas operativos"
                        />
                    }
                />
            </div>

            {/* FAB móvil */}
            {isMobile && (
                <MobileFab
                    countDeleted={countDeleted}
                    canViewTrash={can('inventario.sistemas-operativos.ver-papelera')}
                    canCreate={can('inventario.sistemas-operativos.crear')}
                    onCreateClick={openCreateDialog}
                />
            )}

            {/* Dialog crear/editar */}
            <SistemasOperativosFormDialog
                key={dialogKey}
                open={createOpen}
                onOpenChange={setCreateOpen}
                onSuccess={handleRefresh}
            />
        </>
    );
}

SistemasOperativos.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Sistemas Operativos', href: inventario.sistemasOperativos.index() },
    ],
};