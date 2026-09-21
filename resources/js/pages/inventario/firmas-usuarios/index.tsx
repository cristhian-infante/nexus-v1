import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { usePermissions } from '@/hooks/use-permissions';
import { useIsMobile } from '@/hooks/use-mobile';
import { Plus, Trash2, PenTool } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { PaginatedResponse } from '@/types/pagination';
import { FirmaUsuario, UsuarioDisponible } from './types';
import { MobilePageWrapper } from '@/components/shared/MobilePageWrapper';
import { useMobileList } from '@/hooks/use-mobile-list';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { Column } from './components/columns';
import { FirmaUsuarioMobileCard } from './components/FirmaUsuarioMobileCard';
import { MobileFab } from './components/MobileFab';
import FirmaUsuarioFormDialog from './components/FirmaUsuarioFormDialog';

interface Props {
    firmas: PaginatedResponse<FirmaUsuario>;
    usuariosDisponibles: UsuarioDisponible[];
    search?: string;
}

export default function FirmasUsuariosIndex({ firmas, usuariosDisponibles, search }: Props) {
    usePermissionGuard();
    const { can } = usePermissions();
    const isMobile = useIsMobile();

    const [createOpen, setCreateOpen] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);
    const [dialogKey, setDialogKey] = useState(0);

    const handleRefresh = () => setRefreshKey((p) => p + 1);

    const openCreateDialog = () => {
        setDialogKey((p) => p + 1);
        setCreateOpen(true);
    };

    const mobileList = useMobileList({
        path: firmas.path,
        search,
        only: ['firmas', 'search'],
    });

    return (
        <>
            <Head title="Firmas de usuarios" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold flex items-center gap-2">
                            <PenTool className="h-6 w-6 text-primary" />
                            Firmas de usuarios
                        </h1>
                        <p className="text-muted-foreground">
                            Firmas del personal de TI para las actas de entrega
                        </p>
                    </div>

                    <div className="hidden md:flex items-center gap-2">
                        {can('inventario.firmas-usuarios.crear') && (
                            <Button onClick={openCreateDialog}>
                                <Plus className="mr-2 h-4 w-4" />
                                Nueva firma
                            </Button>
                        )}
                    </div>
                </div>

                <MobilePageWrapper
                    data={firmas.data}
                    searchTerm={mobileList.searchTerm}
                    onSearchChange={mobileList.handleSearch}
                    onPageChange={mobileList.handlePageChange}
                    currentPage={firmas.current_page}
                    lastPage={firmas.last_page}
                    renderItem={(firma) => (
                        <FirmaUsuarioMobileCard firma={firma} onUpdate={handleRefresh} />
                    )}
                    searchPlaceholder="Buscar firmas..."
                    emptyMessage="No hay firmas registradas"
                    desktopComponent={
                        <DataTableWithPagination
                            key={refreshKey}
                            columns={Column({ onUpdate: handleRefresh })}
                            pagination={firmas}
                            search={search}
                            searchPlaceholder="Buscar firmas..."
                            emptyMessage="No hay firmas registradas"
                        />
                    }
                />
            </div>

            {isMobile && (
                <MobileFab
                    countDeleted={0}
                    canViewTrash={can('inventario.firmas-usuarios.ver-papelera')}
                    canCreate={can('inventario.firmas-usuarios.crear')}
                    onCreateClick={openCreateDialog}
                />
            )}

            <FirmaUsuarioFormDialog
                key={dialogKey}
                open={createOpen}
                onOpenChange={setCreateOpen}
                onSuccess={handleRefresh}
            />
        </>
    );
}

FirmasUsuariosIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Firmas de usuarios', href: inventario.firmasUsuarios.index() },
    ],
};