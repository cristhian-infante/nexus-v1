// resources/js/pages/inventario/modelos/trashed/index.tsx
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
import { Modelo } from '../types';
import { TrashedCard } from './components/TrashedCard';
import { trashedColumns } from './components/columns';

interface Props {
    modelos: PaginatedResponse<Modelo>;
    search?: string;
}

export default function TrashedModelos({ modelos, search }: Props) {
    usePermissionGuard();
    const [refreshKey, setRefreshKey] = useState(0);
    const isMobile = useIsMobile();

    const handleRefresh = () => {
        setRefreshKey(prev => prev + 1);
    };

    const { searchTerm, handleSearch, handlePageChange } = useServerTable({
        path: modelos.path,
        search,
        only: ['modelos', 'search'],
    });

    return (
        <>
            <Head title="Papelera - Modelos" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-hidden rounded-xl p-4">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <div className="flex items-center gap-3">
                            <div>
                                <h1 className="text-2xl font-bold">Papelera</h1>
                                <p className="text-muted-foreground">
                                    Administra los modelos eliminados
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
                            {modelos.data.length === 0 ? (
                                <Card className="bg-white border-none shadow-sm rounded-lg">
                                    <CardContent className="p-8 text-center text-muted-foreground">
                                        No hay modelos en la papelera
                                    </CardContent>
                                </Card>
                            ) : (
                                modelos.data.map((modelo) => (
                                    <Card key={modelo.id} className="bg-white border-none shadow-sm rounded-lg">
                                        <CardContent className="p-4">
                                            <TrashedCard modelo={modelo} onUpdate={handleRefresh} />
                                        </CardContent>
                                    </Card>
                                ))
                            )}
                        </div>

                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>Página {modelos.current_page} de {modelos.last_page}</span>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={modelos.current_page <= 1}
                                    onClick={() => handlePageChange(modelos.current_page - 1)}
                                >
                                    Anterior
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={modelos.current_page >= modelos.last_page}
                                    onClick={() => handlePageChange(modelos.current_page + 1)}
                                >
                                    Siguiente
                                </Button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <DataTableWithPagination
                        columns={trashedColumns({ onUpdate: handleRefresh })}
                        pagination={modelos}
                        search={search}
                        searchPlaceholder="Buscar en papelera..."
                        emptyMessage="No hay modelos en la papelera"
                    />
                )}
            </div>
        </>
    );
}

TrashedModelos.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: "#" },
        { title: 'Modelos', href: inventario.modelos.index() },
        { title: 'Papelera', href: inventario.modelos.trashed() },
    ],
};