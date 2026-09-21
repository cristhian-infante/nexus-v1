// resources/js/pages/seguridad/roles/index.tsx

import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import seguridad from '@/routes/seguridad';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { usePermissions } from '@/hooks/use-permissions';
import { useIsMobile } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { MobilePageWrapper } from '@/components/shared/MobilePageWrapper';
import { useMobileList } from '@/hooks/use-mobile-list';
import { PaginatedResponse } from '@/types/pagination';
import { getRoleColumns } from './components/columns';
import RoleFormDialog from './components/RoleFormDialog';
import { RoleMobileCard } from './components/RoleMobileCard';
import { MobileFab } from './components/MobileFab';
import { Permission, Role } from './types';

interface Props {
    roles: PaginatedResponse<Role>;
    permisosDisponibles: Permission[];
    search?: string;
}

export default function RolesIndex({ roles, permisosDisponibles, search }: Props) {
    usePermissionGuard();
    const { can } = usePermissions();
    const isMobile = useIsMobile();

    const [formOpen, setFormOpen] = useState(false);
    const [roleEnEdicion, setRoleEnEdicion] = useState<Role | null>(null);
    const [refreshKey, setRefreshKey] = useState(0);

    const handleRefresh = () => setRefreshKey((prev) => prev + 1);

    const abrirCrear = () => {
        setRoleEnEdicion(null);
        setFormOpen(true);
    };

    const abrirEditar = (role: Role) => {
        setRoleEnEdicion(role);
        setFormOpen(true);
    };

    // Hook para mobile
    const mobileList = useMobileList({
        path: roles.path,
        search,
        only: ['roles', 'search'],
    });

    return (
        <>
            <Head title="Roles y permisos" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Header */}
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Roles y permisos</h1>
                        <p className="text-muted-foreground">
                            Define qué puede hacer cada rol y asígnalo a tus usuarios
                        </p>
                    </div>

                    {/* Acciones desktop */}
                    <div className="hidden md:flex items-center gap-2">
                        {can('seguridad.roles.crear') && (
                            <Button onClick={abrirCrear}>
                                <Plus className="mr-2 h-4 w-4" />
                                Nuevo rol
                            </Button>
                        )}
                    </div>
                </div>

                <MobilePageWrapper
                    data={roles.data}
                    searchTerm={mobileList.searchTerm}
                    onSearchChange={mobileList.handleSearch}
                    onPageChange={mobileList.handlePageChange}
                    currentPage={roles.current_page}
                    lastPage={roles.last_page}
                    renderItem={(role) => (
                        <RoleMobileCard
                            role={role}
                            onEdit={abrirEditar}
                            onUpdate={handleRefresh}
                        />
                    )}
                    searchPlaceholder="Buscar roles..."
                    emptyMessage="Aún no has creado ningún rol"
                    desktopComponent={
                        <DataTableWithPagination
                            key={refreshKey}
                            columns={getRoleColumns({ onEdit: abrirEditar, onUpdate: handleRefresh })}
                            pagination={roles}
                            search={search}
                            searchPlaceholder="Buscar roles..."
                            emptyMessage="Aún no has creado ningún rol"
                        />
                    }
                />
            </div>

            {/* FAB móvil */}
            {isMobile && (
                <MobileFab
                    canCreate={can('seguridad.roles.crear')}
                    onCreateClick={abrirCrear}
                />
            )}

            {/* Dialog crear/editar */}
            <RoleFormDialog
                key={roleEnEdicion?.id ?? 'nuevo'}
                open={formOpen}
                onOpenChange={setFormOpen}
                permisosDisponibles={permisosDisponibles}
                role={roleEnEdicion}
                onSuccess={handleRefresh}
            />
        </>
    );
}

RolesIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Seguridad', href: '#' },
        { title: 'Roles y permisos', href: seguridad.roles.index() },
    ],
};