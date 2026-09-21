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
import { FirmaUsuario } from '../types';
import { TrashedCard } from './components/TrashedCard';
import { trashedColumns } from './components/columns';

interface Props {
    firmas: PaginatedResponse<FirmaUsuario>;
    search?: string;
}

export default function TrashedFirmasUsuarios({ firmas, search }: Props) {
    usePermissionGuard();
    const [refreshKey, setRefreshKey] = useState(0);
    const isMobile = useIsMobile();

    const handleRefresh = () => setRefreshKey((p) => p + 1);

    const { searchTerm, handleSearch, handlePageChange } = useServerTable({
        path: firmas.path,
        search,
        only: ['firmas', 'search'],
    });

    return (
        <>
            <Head title="Papelera - Firmas de usuarios" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center gap-3">
                    <Link href={inventario.firmasUsuarios.index()}>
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
                            Firmas eliminadas ({firmas.total})
                        </p>
                    </div>
                </div>

                {firmas.total === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted/40 mb-4">
                            <Trash2 className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <h2 className="text-lg font-semibold mb-1">Papelera vacía</h2>
                        <p className="text-sm text-muted-foreground max-w-sm">
                            No hay firmas eliminadas. Cuando elimines una, aparecerá aquí.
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
                            {firmas.data.map((firma) => (
                                <Card key={firma.id} className="shadow-sm">
                                    <CardContent className="p-4">
                                        <TrashedCard firma={firma} onUpdate={handleRefresh} />
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>
                                Página {firmas.current_page} de {firmas.last_page}
                            </span>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={firmas.current_page <= 1}
                                    onClick={() => handlePageChange(firmas.current_page - 1)}
                                >
                                    Anterior
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={firmas.current_page >= firmas.last_page}
                                    onClick={() => handlePageChange(firmas.current_page + 1)}
                                >
                                    Siguiente
                                </Button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <DataTableWithPagination
                        key={refreshKey}
                        columns={trashedColumns({ onUpdate: handleRefresh })}
                        pagination={firmas}
                        search={search}
                        searchPlaceholder="Buscar en papelera..."
                        emptyMessage="No hay firmas en la papelera"
                    />
                )}
            </div>
        </>
    );
}

TrashedFirmasUsuarios.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Firmas de usuarios', href: inventario.firmasUsuarios.index() },
        { title: 'Papelera' },
    ],
};