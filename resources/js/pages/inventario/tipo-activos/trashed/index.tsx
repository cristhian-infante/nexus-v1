// resources/js/pages/inventario/tipoActivos/trashed/index.tsx
import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PaginatedResponse } from '@/types/pagination';
import { useState } from 'react';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { useServerTable } from '@/hooks/use-server-table';
import { useIsMobile } from '@/hooks/use-mobile';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { TipoActivo } from '../types/types';
import { trashedColumns } from './components/columns';
import { TrashedCard } from './components/TrashedCard';

interface Props {
    tipoActivos: PaginatedResponse<TipoActivo>;
    search?: string;
}

export default function TrashedTipoActivos({ tipoActivos, search }: Props) {
    usePermissionGuard();
    const [refreshKey, setRefreshKey] = useState(0);
    const isMobile = useIsMobile();

    const handleRefresh = () => {
        setRefreshKey(prev => prev + 1);
    };

    const { searchTerm, handleSearch, handlePageChange } = useServerTable({
        path: tipoActivos.path,
        search,
        only: ['tipoActivos', 'search'],
    });

    return (
        <>
            <Head title="Papelera - Tipo de Activos" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-hidden rounded-xl p-4">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <div className="flex items-center gap-3">
                            <div>
                                <h1 className="text-2xl font-bold">Papelera</h1>
                                <p className="text-muted-foreground">
                                    Administra los tipos de activos eliminados
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {isMobile ? (
                    <div className="flex flex-col gap-3">
                        <div className="relative">
                            <Input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => handleSearch(e.target.value)}
                                placeholder="Buscar en papelera..."
                                className="h-10"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            {tipoActivos.data.length === 0 ? (
                                <Card className="bg-white border-none shadow-sm rounded-lg">
                                    <CardContent className="p-8 text-center text-muted-foreground">
                                        No hay tipos de activos en la papelera
                                    </CardContent>
                                </Card>
                            ) : (
                                tipoActivos.data.map((tipoActivo) => (
                                    <Card key={tipoActivo.id} className="bg-white border-none shadow-sm rounded-lg">
                                        <CardContent className="p-4">
                                            <TrashedCard tipoActivo={tipoActivo} onUpdate={handleRefresh} />
                                        </CardContent>
                                    </Card>
                                ))
                            )}
                        </div>

                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>Página {tipoActivos.current_page} de {tipoActivos.last_page}</span>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" disabled={tipoActivos.current_page <= 1} onClick={() => handlePageChange(tipoActivos.current_page - 1)}>
                                    Anterior
                                </Button>
                                <Button variant="outline" size="sm" disabled={tipoActivos.current_page >= tipoActivos.last_page} onClick={() => handlePageChange(tipoActivos.current_page + 1)}>
                                    Siguiente
                                </Button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <DataTableWithPagination
                        columns={trashedColumns({ onUpdate: handleRefresh })}
                        pagination={tipoActivos}
                        search={search}
                        searchPlaceholder="Buscar en papelera..."
                        emptyMessage="No hay tipos de activos en la papelera"
                    />
                )}
            </div>
        </>
    );
}

TrashedTipoActivos.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: "#" },
        { title: 'Tipo de Activos', href: inventario.tipoActivos.index() },
        { title: 'Papelera', href: inventario.tipoActivos.trashed() },
    ],
};