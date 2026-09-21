// resources/js/pages/inventario/antivirus/index.tsx

import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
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
import AntivirusFormDialog from './components/AntivirusFormDialog';
import { AntivirusMobileCard } from './components/AntivirusMobileCard';
import { MobileFab } from './components/MobileFab';
import { Antivirus } from './types';

interface Props {
    antivirus: PaginatedResponse<Antivirus>;
    countDeleted: number;
    search?: string;
}

export default function IndexAntivirus({ antivirus, countDeleted, search }: Props) {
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
        path: antivirus.path,
        search,
        only: ['antivirus', 'search'],
    });

    return (
        <>
            <Head title="Antivirus" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Header */}
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Antivirus</h1>
                        <p className="text-muted-foreground">
                            Administra los antivirus de tu inventario
                        </p>
                    </div>

                    {/* Acciones desktop */}
                    <div className="hidden md:flex items-center gap-2">
                        {can('inventario.antivirus.ver-papelera') && countDeleted > 0 && (
                            <Link href={inventario.antivirus.trashed()}>
                                <Button variant="outline">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Papelera ({countDeleted})
                                </Button>
                            </Link>
                        )}
                        {can('inventario.antivirus.crear') && (
                            <Button onClick={openCreateDialog}>
                                <Plus className="mr-2 h-4 w-4" />
                                Nuevo Antivirus
                            </Button>
                        )}
                    </div>
                </div>

                <MobilePageWrapper
                    data={antivirus.data}
                    searchTerm={mobileList.searchTerm}
                    onSearchChange={mobileList.handleSearch}
                    onPageChange={mobileList.handlePageChange}
                    currentPage={antivirus.current_page}
                    lastPage={antivirus.last_page}
                    renderItem={(item) => (
                        <AntivirusMobileCard
                            antivirus={item}
                            onUpdate={handleRefresh}
                        />
                    )}
                    searchPlaceholder="Buscar antivirus..."
                    emptyMessage="No se encontraron antivirus"
                    desktopComponent={
                        <DataTableWithPagination
                            key={refreshKey}
                            columns={Column({ onUpdate: handleRefresh })}
                            pagination={antivirus}
                            search={search}
                            searchPlaceholder="Buscar antivirus..."
                            emptyMessage="No se encontraron antivirus"
                        />
                    }
                />
            </div>

            {/* FAB móvil */}
            {isMobile && (
                <MobileFab
                    countDeleted={countDeleted}
                    canViewTrash={can('inventario.antivirus.ver-papelera')}
                    canCreate={can('inventario.antivirus.crear')}
                    onCreateClick={openCreateDialog}
                />
            )}

            {/* Dialog crear/editar */}
            <AntivirusFormDialog
                key={dialogKey}
                open={createOpen}
                onOpenChange={setCreateOpen}
                onSuccess={handleRefresh}
            />
        </>
    );
}

IndexAntivirus.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Antivirus', href: inventario.antivirus.index() },
    ],
};