// resources/js/pages/inventario/fabricantes/trashed/index.tsx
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
import { Fabricante } from './types/types';
import { TrashedCard } from './trashed/components/TrashedCard';
import { trashedColumns } from './trashed/components/columns';

interface Props {
    fabricantes: PaginatedResponse<Fabricante>;
    search?: string;
}

export default function TrashedFabricantes({ fabricantes, search }: Props) {
    usePermissionGuard();
    const [refreshKey, setRefreshKey] = useState(0);
    const isMobile = useIsMobile();

    const handleRefresh = () => {
        setRefreshKey(prev => prev + 1);
    };

    // 👇 Control manual para móvil
    const { searchTerm, handleSearch, handlePageChange } = useServerTable({
        path: fabricantes.path,
        search,
        only: ['fabricantes', 'search'],
    });

    return (
        <>
            <Head title="Papelera - Fabricantes" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-hidden rounded-xl p-4">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <div className="flex items-center gap-3">
                            <Link href={inventario.fabricantes.index()}>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <ArrowLeft className="h-4 w-4" />
                                </Button>
                            </Link>
                            <div>
                                <h1 className="text-2xl font-bold">Papelera</h1>
                                <p className="text-muted-foreground">
                                    Administra los fabricantes eliminados
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {isMobile ? (
                    // 👇 VISTA MÓVIL MANUAL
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
                            {fabricantes.data.map((fabricante) => (
                                <Card key={fabricante.id} className="bg-white border-none shadow-sm rounded-lg">
                                    <CardContent className="p-4">
                                        <TrashedCard fabricante={fabricante} onUpdate={handleRefresh} />
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>Página {fabricantes.current_page} de {fabricantes.last_page}</span>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" disabled={fabricantes.current_page <= 1} onClick={() => handlePageChange(fabricantes.current_page - 1)}>
                                    Anterior
                                </Button>
                                <Button variant="outline" size="sm" disabled={fabricantes.current_page >= fabricantes.last_page} onClick={() => handlePageChange(fabricantes.current_page + 1)}>
                                    Siguiente
                                </Button>
                            </div>
                        </div>
                    </div>
                ) : (
                    // 👇 VISTA DESKTOP
                    <div className="hidden md:block">
                        <DataTableWithPagination
                            columns={trashedColumns({ onUpdate: handleRefresh })}
                            pagination={fabricantes}
                            search={search}
                            searchPlaceholder="Buscar en papelera..."
                            emptyMessage="No hay fabricantes en la papelera"
                        />
                    </div>
                )}
            </div>
        </>
    );
}

TrashedFabricantes.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: "#" },
        { title: 'Fabricantes', href: inventario.fabricantes.index() },
        { title: 'Papelera', href: inventario.fabricantes.trashed() },
    ],
};