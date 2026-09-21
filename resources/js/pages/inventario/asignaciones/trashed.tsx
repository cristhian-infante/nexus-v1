// resources/js/pages/inventario/asignaciones/trashed/index.tsx
import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PaginatedResponse } from '@/types/pagination';
import { useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { useServerTable } from '@/hooks/use-server-table';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { Asignacion } from './types';
import { TrashedCard } from './trashed/components/TrashedCard';
import { trashedColumns } from './trashed/components/columns';

interface Props {
    asignaciones: PaginatedResponse<Asignacion>;
    search?: string;
}

export default function TrashedAsignaciones({ asignaciones, search }: Props) {
    usePermissionGuard();
    const [refreshKey, setRefreshKey] = useState(0);
    const isMobile = useIsMobile();

    const handleRefresh = () => setRefreshKey((prev) => prev + 1);

    const { searchTerm, handleSearch, handlePageChange } = useServerTable({
        path: asignaciones.path,
        search,
        only: ['asignaciones', 'search'],
    });

    return (
        <>
            <Head title="Papelera - Asignaciones" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Header */}
                <div className="flex items-center gap-3">
                    <Link href={inventario.asignaciones.index()}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold flex items-center gap-2">
                            <Trash2 className="h-5 w-5 text-muted-foreground" />
                            Papelera
                        </h1>
                        <p className="text-muted-foreground">
                            Asignaciones eliminadas ({asignaciones.total})
                        </p>
                    </div>
                </div>

                {asignaciones.total === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted/40 mb-4">
                            <Trash2 className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <h2 className="text-lg font-semibold mb-1">
                            Papelera vacía
                        </h2>
                        <p className="text-sm text-muted-foreground max-w-sm">
                            No hay asignaciones eliminadas. Cuando elimines una, aparecerá aquí.
                        </p>
                    </div>
                ) : isMobile ? (
                    <div className="flex flex-col gap-3">
                        <Input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => handleSearch(e.target.value)}
                            placeholder="Buscar en papelera..."
                            className="h-10"
                        />

                        <div className="flex flex-col gap-2">
                            {asignaciones.data.map((asignacion) => (
                                <Card key={asignacion.id} className="shadow-sm">
                                    <CardContent className="p-4">
                                        <TrashedCard
                                            asignacion={asignacion}
                                            onUpdate={handleRefresh}
                                        />
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>
                                Página {asignaciones.current_page} de{' '}
                                {asignaciones.last_page}
                            </span>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={asignaciones.current_page <= 1}
                                    onClick={() =>
                                        handlePageChange(asignaciones.current_page - 1)
                                    }
                                >
                                    Anterior
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={
                                        asignaciones.current_page >= asignaciones.last_page
                                    }
                                    onClick={() =>
                                        handlePageChange(asignaciones.current_page + 1)
                                    }
                                >
                                    Siguiente
                                </Button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="hidden md:block">
                        <DataTableWithPagination
                            key={refreshKey}
                            columns={trashedColumns({ onUpdate: handleRefresh })}
                            pagination={asignaciones}
                            search={search}
                            searchPlaceholder="Buscar en papelera..."
                            emptyMessage="No hay asignaciones en la papelera"
                        />
                    </div>
                )}
            </div>
        </>
    );
}

TrashedAsignaciones.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Asignaciones', href: inventario.asignaciones.index() },
        { title: 'Papelera' },
    ],
};