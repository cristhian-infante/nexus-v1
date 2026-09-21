// resources/js/pages/inventario/tipoActivos/index.tsx
import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { TipoActivo } from './types/types';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { PaginatedResponse } from '@/types/pagination';
import { useState } from 'react';
import TipoActivoFormDialog from './components/TipoActivoFormDialog';
import { Column } from './components/Columns';
import { useMobileList } from '@/hooks/use-mobile-list';
import { useServerTable } from '@/hooks/use-server-table';
import { MobilePageWrapper } from '@/components/shared/MobilePageWrapper';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { MobileFab } from './components/MobileFab';
import { useIsMobile } from '@/hooks/use-mobile';
import { TipoActivoMobileCard } from './components/TipoActivoMobileCard';
import { useConfirmStore } from '@/stores/useConfirmStore';
import { router } from '@inertiajs/react';

interface Props {
    tipoActivos: PaginatedResponse<TipoActivo>;
    countDeleted: number;
    search?: string;
}

export default function TipoActivos({ tipoActivos, countDeleted, search }: Props) {
    usePermissionGuard();
    const { can } = usePermissions();
    const confirm = useConfirmStore((state) => state.confirm);
    const [createOpen, setCreateOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const [selectedTipoActivo, setSelectedTipoActivo] = useState<TipoActivo | null>(null);
    const [refreshKey, setRefreshKey] = useState(0);
    const [dialogKey, setDialogKey] = useState(0);
    const isMobile = useIsMobile();

    const handleRefresh = () => {
        setRefreshKey(prev => prev + 1);
    };

    const openCreateDialog = () => {
        setSelectedTipoActivo(null);
        setDialogKey(prev => prev + 1);
        setCreateOpen(true);
    };

    const openEditDialog = (tipoActivo: TipoActivo) => {
        setSelectedTipoActivo(tipoActivo);
        setDialogKey(prev => prev + 1);
        setEditOpen(true);
    };

    const handleDelete = (tipoActivo: TipoActivo) => {
        confirm({
            icon: 'warning',
            title: 'Eliminar tipo de activo',
            message: `¿Estás seguro de eliminar "${tipoActivo.nombre}"?`,
            onConfirm: () => router.delete(
                inventario.tipoActivos.destroy(tipoActivo.id),
                {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: () => handleRefresh(),
                }
            ),
        });
    };

    // Hook para desktop
    const { searchTerm, handleSearch, handlePageChange } = useServerTable({
        path: tipoActivos.path,
        search,
        only: ['tipoActivos', 'search'],
    });

    // Hook para mobile
    const mobileList = useMobileList({
        path: tipoActivos.path,
        search,
        only: ['tipoActivos', 'search'],
    });

    const renderDesktopActions = () => {
        return (
            <div className="hidden md:flex items-center gap-2">
                {can('inventario.tipo-activos.ver-papelera') && countDeleted > 0 && (
                    <Link href={inventario.tipoActivos.trashed()}>
                        <Button variant="outline">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Papelera ({countDeleted})
                        </Button>
                    </Link>
                )}
                {can('inventario.tipo-activos.crear') && (
                    <Button onClick={openCreateDialog}>
                        <Plus className="mr-2 h-4 w-4" />
                        Nuevo Tipo de Activo
                    </Button>
                )}
            </div>
        );
    };

    return (
        <>
            <Head title="Tipo de Activos" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Tipo de Activos</h1>
                        <p className="text-muted-foreground">
                            Administra los tipos de activos de tu inventario
                        </p>
                    </div>
                    {renderDesktopActions()}
                </div>

                <MobilePageWrapper
                    data={tipoActivos.data}
                    searchTerm={mobileList.searchTerm}
                    onSearchChange={mobileList.handleSearch}
                    onPageChange={mobileList.handlePageChange}
                    currentPage={tipoActivos.current_page}
                    lastPage={tipoActivos.last_page}
                    renderItem={(tipoActivo) => (
                        <TipoActivoMobileCard
                            tipoActivo={tipoActivo}
                            canEdit={can('inventario.tipo-activos.editar')}
                            canDelete={can('inventario.tipo-activos.eliminar')}
                            onEdit={() => openEditDialog(tipoActivo)}
                            onDelete={() => handleDelete(tipoActivo)}
                        />
                    )}
                    searchPlaceholder="Buscar tipos de activos..."
                    emptyMessage="No se encontraron tipos de activos"
                    desktopComponent={
                        <DataTableWithPagination
                            columns={Column({ onUpdate: handleRefresh })}
                            pagination={tipoActivos}
                            search={search}
                            searchPlaceholder="Buscar tipos de activos..."
                            emptyMessage="No se encontraron tipos de activos"
                        />
                    }
                />
            </div>

            {isMobile && (
                <MobileFab
                    countDeleted={countDeleted}
                    canViewTrash={can('inventario.tipo-activos.ver-papelera')}
                    canCreate={can('inventario.tipo-activos.crear')}
                    onCreateClick={openCreateDialog}
                />
            )}

            {/* Diálogo para crear */}
            <TipoActivoFormDialog
                key={`create-${dialogKey}`}
                open={createOpen}
                onOpenChange={setCreateOpen}
                onSuccess={handleRefresh}
            />

            {/* Diálogo para editar */}
            <TipoActivoFormDialog
                key={`edit-${dialogKey}`}
                open={editOpen}
                onOpenChange={setEditOpen}
                tipoActivo={selectedTipoActivo}
                onSuccess={handleRefresh}
            />
        </>
    );
}

TipoActivos.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: "#" },
        { title: 'Tipo de Activos', href: inventario.tipoActivos.index() },
    ],
};