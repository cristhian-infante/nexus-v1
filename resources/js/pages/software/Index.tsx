// resources/js/pages/software/Index.tsx
// Una sola página para sistemas operativos y aplicaciones (según /software/{tipo}); los antivirus son aplicaciones

import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { dashboard } from '@/routes';
import software from '@/routes/software';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { usePermissions } from '@/hooks/use-permissions';
import { useIsMobile } from '@/hooks/use-mobile';
import { useMobileList } from '@/hooks/use-mobile-list';
import { Button } from '@/components/ui/button';
import { MobilePageWrapper } from '@/components/shared/MobilePageWrapper';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { PaginatedResponse } from '@/types/pagination';
import type { Software, TipoMeta } from './types';
import { useTipoSoftware } from './hooks/use-tipo-software';
import { Column } from './components/Columns';
import SoftwareFormDialog from './components/SoftwareFormDialog';
import { SoftwareMobileCard } from './components/SoftwareMobileCard';
import { MobileFab } from './components/MobileFab';

interface Props extends TipoMeta {
    items: PaginatedResponse<Software>;
    countDeleted: number;
    search?: string;
}

export default function SoftwareIndex({ items, countDeleted, search }: Props) {
    usePermissionGuard();
    const { can } = usePermissions();
    const isMobile = useIsMobile();
    const { titulo, slug, etiqueta, permiso, opcionesAplicacion } = useTipoSoftware();

    const [createOpen, setCreateOpen] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);
    const [dialogKey, setDialogKey] = useState(0);

    const handleRefresh = () => setRefreshKey((prev) => prev + 1);

    const openCreateDialog = () => {
        setDialogKey((prev) => prev + 1);
        setCreateOpen(true);
    };

    const mobileList = useMobileList({
        path: items.path,
        search,
        only: ['items', 'search', 'countDeleted'],
    });

    const placeholder = `Buscar en ${titulo.toLowerCase()}...`;
    const vacio = `No se encontraron registros de ${titulo.toLowerCase()}`;

    return (
        <>
            <Head title={titulo} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">{titulo}</h1>
                        <p className="text-muted-foreground">Administra el catálogo de {titulo.toLowerCase()}</p>
                    </div>

                    <div className="hidden items-center gap-2 md:flex">
                        {can(permiso('ver-papelera')) && countDeleted > 0 && (
                            <Link href={software.trashed({ tipo: slug })}>
                                <Button variant="outline">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Papelera ({countDeleted})
                                </Button>
                            </Link>
                        )}
                        {can(permiso('crear')) && (
                            <Button onClick={openCreateDialog}>
                                <Plus className="mr-2 h-4 w-4" />
                                Nuevo: {etiqueta.toLowerCase()}
                            </Button>
                        )}
                    </div>
                </div>

                <MobilePageWrapper
                    data={items.data}
                    searchTerm={mobileList.searchTerm}
                    onSearchChange={mobileList.handleSearch}
                    onPageChange={mobileList.handlePageChange}
                    currentPage={items.current_page}
                    lastPage={items.last_page}
                    renderItem={(item) => <SoftwareMobileCard item={item} onUpdate={handleRefresh} />}
                    searchPlaceholder={placeholder}
                    emptyMessage={vacio}
                    desktopComponent={
                        <DataTableWithPagination
                            key={refreshKey}
                            columns={Column({ onUpdate: handleRefresh, opcionesAplicacion })}
                            pagination={items}
                            search={search}
                            searchPlaceholder={placeholder}
                            emptyMessage={vacio}
                        />
                    }
                />
            </div>

            {isMobile && (
                <MobileFab
                    countDeleted={countDeleted}
                    canViewTrash={can(permiso('ver-papelera'))}
                    canCreate={can(permiso('crear'))}
                    onCreateClick={openCreateDialog}
                />
            )}

            <SoftwareFormDialog key={dialogKey} open={createOpen} onOpenChange={setCreateOpen} onSuccess={handleRefresh} />
        </>
    );
}

SoftwareIndex.layout = (props: Props) => ({
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Software', href: '#' },
        { title: props.titulo, href: software.index({ tipo: props.slug }) },
    ],
});
