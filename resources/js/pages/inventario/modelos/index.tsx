// resources/js/pages/inventario/modelos/index.tsx
import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { Modelo } from './types';
import { PaginatedResponse } from '@/types/pagination';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { useState, useEffect } from 'react';
import { usePermissions } from '@/hooks/use-permissions';
import { Plus, Trash2, ChevronDown, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ModeloFormDialog from './components/ModeloFormDialog';
import { Column, ModeloSpecsRow } from './components/Columns';
import { useServerTable } from '@/hooks/use-server-table';
import { useMobileList } from '@/hooks/use-mobile-list';
import { MobilePageWrapper } from '@/components/shared/MobilePageWrapper';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import ModeloMobileCard from './components/ModeloMobileCard';
import { MobileFab } from './components/MobileFab';
import { useIsMobile } from '@/hooks/use-mobile';
import { useConfirmStore } from '@/stores/useConfirmStore';
import { router } from '@inertiajs/react';

interface Props {
    modelos: PaginatedResponse<Modelo>;
    countDeleted: number;
    search?: string;
    fabricantes?: any[];
    tipoActivos?: any[];
}

export default function Modelos({ modelos, countDeleted, search, fabricantes, tipoActivos }: Props) {
    usePermissionGuard();
    const { can } = usePermissions();
    const confirm = useConfirmStore((state) => state.confirm);
    const [createOpen, setCreateOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const [selectedModelo, setSelectedModelo] = useState<Modelo | null>(null);
    const [refreshKey, setRefreshKey] = useState(0);
    const [dialogKey, setDialogKey] = useState(0);
    const isMobile = useIsMobile();

    // 👇 Estado para filas expandidas
    const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

    const toggleRow = (id: number) => {
        const newExpanded = new Set(expandedRows);
        if (newExpanded.has(id)) {
            newExpanded.delete(id);
        } else {
            newExpanded.add(id);
        }
        setExpandedRows(newExpanded);
    };

    const handleRefresh = () => {
        setRefreshKey(prev => prev + 1);
    };

    const openCreateDialog = () => {
        setSelectedModelo(null);
        setDialogKey(prev => prev + 1);
        setCreateOpen(true);
    };

    const openEditDialog = (modelo: Modelo) => {
        setSelectedModelo(modelo);
        setDialogKey(prev => prev + 1);
        setEditOpen(true);
    };

    const handleDelete = (modelo: Modelo) => {
        confirm({
            icon: 'warning',
            title: 'Eliminar modelo',
            message: `¿Estás seguro de eliminar "${modelo.nombre}"?`,
            onConfirm: () => router.delete(
                inventario.modelos.destroy(modelo.id),
                {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: () => handleRefresh(),
                }
            ),
        });
    };

    //hook para desktop y mobile
    const { searchTerm, handleSearch, handlePageChange } = useServerTable({
        path: modelos.path,
        search,
        only: ['modelos', 'search'],
    });

    // Hook para mobile
    const mobileList = useMobileList({
        path: modelos.path,
        search,
        only: ['modelos', 'search'],
    });

    const renderDesktopActions = () => {
        return (
            <div className="hidden md:flex items-center gap-2">
                {can('inventario.modelos.ver-papelera') && countDeleted > 0 && (
                    <Link href={inventario.modelos.trashed()}>
                        <Button variant="outline">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Papelera ({countDeleted})
                        </Button>
                    </Link>
                )}
                {can('inventario.modelos.crear') && (
                    <Button onClick={openCreateDialog}>
                        <Plus className="mr-2 h-4 w-4" />
                        Nuevo Modelo
                    </Button>
                )}
            </div>
        );
    };

    return (
        <>
            <Head title="Modelos" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Modelos</h1>
                        <p className="text-muted-foreground">
                            Administra los modelos de tu inventario
                        </p>
                    </div>
                    {renderDesktopActions()}
                </div>

                <MobilePageWrapper
                    data={modelos.data}
                    searchTerm={mobileList.searchTerm}
                    onSearchChange={mobileList.handleSearch}
                    onPageChange={mobileList.handlePageChange}
                    currentPage={modelos.current_page}
                    lastPage={modelos.last_page}
                    renderItem={(modelo) => (
                        <ModeloMobileCard
                            key={modelo.id}
                            modelo={modelo}
                            canEdit={can('inventario.modelos.editar')}
                            canDelete={can('inventario.modelos.eliminar')}
                            onEdit={() => openEditDialog(modelo)}
                            onDelete={() => handleDelete(modelo)}
                            onUpdate={handleRefresh}
                        />
                    )}
                    searchPlaceholder="Buscar modelos..."
                    emptyMessage="No se encontraron modelos"
                    desktopComponent={
                        <DataTableWithPagination
                            columns={Column({
                                onUpdate: handleRefresh,
                                fabricantes: fabricantes || [],
                                tipoActivos: tipoActivos || [],
                            })}
                            pagination={modelos}
                            search={search}
                            searchPlaceholder="Buscar modelos..."
                            emptyMessage="No se encontraron modelos"
                            renderSubComponent={({ row }) => <ModeloSpecsRow modelo={row.original} />} // 👈 nuevo
                        />
                    }
                />
            </div>

            {isMobile && (
                <MobileFab
                    countDeleted={countDeleted}
                    canViewTrash={can('inventario.modelos.ver-papelera')}
                    canCreate={can('inventario.modelos.crear')}
                    onCreateClick={openCreateDialog}
                />
            )}

            {/* Diálogo para crear */}
            <ModeloFormDialog
                key={`create-${dialogKey}`}
                open={createOpen}
                onOpenChange={setCreateOpen}
                onSuccess={handleRefresh}
                fabricantes={fabricantes || []}
                tipoActivos={tipoActivos || []}
            />

            {/* Diálogo para editar */}
            <ModeloFormDialog
                key={`edit-${dialogKey}`}
                open={editOpen}
                onOpenChange={setEditOpen}
                modelo={selectedModelo}
                onSuccess={handleRefresh}
                fabricantes={fabricantes || []}
                tipoActivos={tipoActivos || []}
            />
        </>
    );
}

Modelos.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard(), },
        { title: 'Inventario', href: '#' },
        { title: 'Modelos', href: inventario.modelos.index() },
    ],
};