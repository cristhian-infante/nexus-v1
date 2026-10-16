// resources/js/pages/seguridad/usuarios/Index.tsx

import { Usuario, Role, SelectOption } from './types';
import { PaginatedResponse } from '@/types/pagination';
import { dashboard } from '@/routes';
import seguridad from '@/routes/seguridad';
import { Head, Link } from '@inertiajs/react';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { usePermissions } from '@/hooks/use-permissions';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus, RefreshCw, Trash2 } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { MobilePageWrapper } from '@/components/shared/MobilePageWrapper';
import { useMobileList } from '@/hooks/use-mobile-list';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { getUsuarioColumns } from './components/columns';
import { UsuarioMobileCard } from './components/UsuarioMobileCard';
import { MobileFab } from './components/MobileFab';
import UsuarioFormDialog from './components/Dialogs/UsuarioFormDialog';
import { SincronizarEntraDialog } from './components/Dialogs/SincronizarEntraDialog';

interface Props {
    usuarios: PaginatedResponse<Usuario>;
    countDeleted: number;
    search?: string;
    roles: Role[];
    empresas: SelectOption[];
    sedes: SelectOption[];
    cargos: SelectOption[];
    sincronizacion: {
        configurada: boolean;
        ultima: { fecha: string; totales: Record<string, number> } | null;
    };
}

export default function UsuariosIndex({
    usuarios,
    countDeleted,
    search,
    roles,
    empresas,
    sedes,
    cargos,
    sincronizacion,
}: Props) {
    usePermissionGuard();
    const { can } = usePermissions();
    const isMobile = useIsMobile();

    const [createOpen, setCreateOpen] = useState(false);
    const [sincronizando, setSincronizando] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);
    const [dialogKey, setDialogKey] = useState(0);

    const handleRefresh = () => setRefreshKey((prev) => prev + 1);

    const openCreateDialog = () => {
        setDialogKey((prev) => prev + 1);
        setCreateOpen(true);
    };

    // Hook para móvil
    const mobileList = useMobileList({
        path: usuarios.path,
        search,
        only: ['usuarios', 'search'],
    });

    return (
        <>
            <Head title="Usuarios" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Header */}
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Usuarios</h1>
                        <p className="text-muted-foreground">
                            Administra los usuarios del sistema
                        </p>
                        {sincronizacion.ultima && (
                            <p className="text-xs text-muted-foreground">
                                Última sincronización con Microsoft:{' '}
                                {new Date(sincronizacion.ultima.fecha).toLocaleString('es-PE', {
                                    dateStyle: 'medium',
                                    timeStyle: 'short',
                                })}{' '}
                                · {sincronizacion.ultima.totales.creados ?? 0} nuevos ·{' '}
                                {sincronizacion.ultima.totales.desactivados ?? 0} desactivados
                            </p>
                        )}
                    </div>

                    {/* Acciones desktop */}
                    <div className="hidden md:flex items-center gap-2">
                        {can('seguridad.usuarios.ver-papelera') && countDeleted > 0 && (
                            <Link href={seguridad.usuarios.trashed()}>
                                <Button variant="outline">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Papelera ({countDeleted})
                                </Button>
                            </Link>
                        )}
                        {can('seguridad.usuarios.crear') && sincronizacion.configurada && (
                            <Button variant="outline" onClick={() => setSincronizando(true)}>
                                <RefreshCw className="mr-2 h-4 w-4" />
                                Sincronizar con Microsoft
                            </Button>
                        )}
                        {can('seguridad.usuarios.crear') && (
                            <Button onClick={openCreateDialog}>
                                <Plus className="mr-2 h-4 w-4" />
                                Nuevo Usuario
                            </Button>
                        )}
                    </div>
                </div>

                <MobilePageWrapper
                    data={usuarios.data}
                    searchTerm={mobileList.searchTerm}
                    onSearchChange={mobileList.handleSearch}
                    onPageChange={mobileList.handlePageChange}
                    currentPage={usuarios.current_page}
                    lastPage={usuarios.last_page}
                    renderItem={(usuario) => (
                        <UsuarioMobileCard
                            usuario={usuario}
                            roles={roles}
                            empresas={empresas}
                            sedes={sedes}
                            cargos={cargos}
                            onUpdate={handleRefresh}
                        />
                    )}
                    searchPlaceholder="Buscar usuarios..."
                    emptyMessage="No se encontraron usuarios"
                    desktopComponent={
                        <DataTableWithPagination
                            key={refreshKey}
                            columns={getUsuarioColumns({
                                onUpdate: handleRefresh,
                                roles,
                                empresas,
                                sedes,
                                cargos,
                            })}
                            pagination={usuarios}
                            search={search}
                            searchPlaceholder="Buscar usuarios..."
                            emptyMessage="No se encontraron usuarios"
                        />
                    }
                />
            </div>

            {/* FAB móvil */}
            {isMobile && (
                <MobileFab
                    countDeleted={countDeleted}
                    canViewTrash={can('seguridad.usuarios.ver-papelera')}
                    canCreate={can('seguridad.usuarios.crear')}
                    onCreateClick={openCreateDialog}
                />
            )}

            {/* Modal de creación */}
            <UsuarioFormDialog
                key={dialogKey}
                open={createOpen}
                onOpenChange={setCreateOpen}
                roles={roles}
                empresas={empresas}
                sedes={sedes}
                cargos={cargos}
                onSuccess={handleRefresh}
            />
            <SincronizarEntraDialog open={sincronizando} onOpenChange={setSincronizando} />
        </>
    );
}

UsuariosIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Seguridad', href: '#' },
        { title: 'Usuarios', href: seguridad.usuarios.index() },
    ],
};