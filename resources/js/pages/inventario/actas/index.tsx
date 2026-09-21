// resources/js/pages/inventario/actas/index.tsx
import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { PaginatedResponse } from '@/types/pagination';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { useServerTable } from '@/hooks/use-server-table';
import { useIsMobile } from '@/hooks/use-mobile';
import { MobilePageWrapper } from '@/components/shared/MobilePageWrapper';
import { useMobileList } from '@/hooks/use-mobile-list';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Column } from './components/columns';
import { ActaCard } from './components/ActaCard';
import { ActaEmptyState } from './components/ActaEmptyState';
import { useActasFilters } from './hooks/useActasFilters';
import { Acta, ConteosActas, EstadoAprobacion } from './types/types';

interface Props {
    actas: PaginatedResponse<Acta>;
    conteos: ConteosActas;
    estado: EstadoAprobacion;
}

export default function ActasIndex({ actas, conteos, estado }: Props) {
    usePermissionGuard();
    const isMobile = useIsMobile();
    const { changeEstado } = useActasFilters({ initialEstado: estado });

    const { searchTerm, handleSearch, handlePageChange } = useServerTable({
        path: actas.path,
        only: ['actas', 'search', 'estado'],
    });

    const mobileList = useMobileList({
        path: actas.path,
        only: ['actas', 'search', 'estado'],
    });

    // ─── Tabs de filtrado ────────────────────────────────────
    const renderTabs = () => (
        <Tabs value={estado} onValueChange={(v) => changeEstado(v as EstadoAprobacion)}>
            <TabsList className="grid w-full grid-cols-3 max-w-md">
                <TabsTrigger value="PENDIENTE">
                    Pendientes
                    {conteos.pendientes > 0 && (
                        <Badge variant="secondary" className="ml-2">
                            {conteos.pendientes}
                        </Badge>
                    )}
                </TabsTrigger>
                <TabsTrigger value="APROBADO">
                    Aprobadas
                    {conteos.aprobadas > 0 && (
                        <Badge variant="secondary" className="ml-2">
                            {conteos.aprobadas}
                        </Badge>
                    )}
                </TabsTrigger>
                <TabsTrigger value="RECHAZADO">
                    Rechazadas
                    {conteos.rechazadas > 0 && (
                        <Badge variant="secondary" className="ml-2">
                            {conteos.rechazadas}
                        </Badge>
                    )}
                </TabsTrigger>
            </TabsList>
        </Tabs>
    );

    // ─── Empty state (si no hay actas) ───────────────────────
    const renderEmpty = () => {
        if (actas.data.length > 0) return null;
        return <ActaEmptyState estado={estado} />;
    };

    return (
        <>
            <Head title="Mis Actas" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-hidden rounded-xl p-4">
                {/* Encabezado */}
                <div className="flex flex-col gap-3">
                    <div>
                        <h1 className="text-2xl font-bold">Mis Actas</h1>
                        <p className="text-muted-foreground">
                            Revisa y aprueba las actas de tus equipos asignados
                        </p>
                    </div>
                    {renderTabs()}
                </div>

                {/* Contenido */}
                {actas.data.length === 0 ? (
                    renderEmpty()
                ) : (
                    <MobilePageWrapper
                        data={actas.data}
                        searchTerm={mobileList.searchTerm}
                        onSearchChange={mobileList.handleSearch}
                        onPageChange={mobileList.handlePageChange}
                        currentPage={actas.current_page}
                        lastPage={actas.last_page}
                        renderItem={(acta) => <ActaCard acta={acta} />}
                        searchPlaceholder="Buscar por código o equipo..."
                        emptyMessage="No hay actas para mostrar"
                        desktopComponent={
                            <DataTableWithPagination
                                columns={Column()}
                                pagination={actas}
                                search={searchTerm}
                                onSearchChange={handleSearch}
                                onPageChange={handlePageChange}
                                searchPlaceholder="Buscar por código o equipo..."
                                emptyMessage="No hay actas para mostrar"
                            />
                        }
                    />
                )}
            </div>
        </>
    );
}

ActasIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Mis Actas', href: inventario.actas.index() },
    ],
};