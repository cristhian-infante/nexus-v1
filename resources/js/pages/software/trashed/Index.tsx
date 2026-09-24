// resources/js/pages/software/trashed/Index.tsx

import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { dashboard } from '@/routes';
import software from '@/routes/software';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { useIsMobile } from '@/hooks/use-mobile';
import { useServerTable } from '@/hooks/use-server-table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { PaginatedResponse } from '@/types/pagination';
import type { Software, TipoMeta } from '../types';
import { useTipoSoftware } from '../hooks/use-tipo-software';
import { trashedColumns } from './components/columns';
import { TrashedCard } from './components/TrashedCard';

interface Props extends TipoMeta {
    items: PaginatedResponse<Software>;
    search?: string;
}

export default function TrashedSoftware({ items, search }: Props) {
    usePermissionGuard();
    const [refreshKey, setRefreshKey] = useState(0);
    const isMobile = useIsMobile();
    const { titulo, slug } = useTipoSoftware();

    const handleRefresh = () => setRefreshKey((prev) => prev + 1);

    const { searchTerm, handleSearch, handlePageChange } = useServerTable({
        path: items.path,
        search,
        only: ['items', 'search'],
    });

    return (
        <>
            <Head title={`Papelera - ${titulo}`} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center gap-3">
                    <Link href={software.index({ tipo: slug })}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold">Papelera</h1>
                        <p className="text-muted-foreground">Registros eliminados de {titulo.toLowerCase()}</p>
                    </div>
                </div>

                {isMobile ? (
                    <div className="flex flex-col gap-3">
                        <Input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => handleSearch(e.target.value)}
                            placeholder="Buscar en papelera..."
                            className="h-10"
                        />

                        <div className="flex flex-col gap-2">
                            {items.data.map((item) => (
                                <Card key={item.id} className="rounded-lg border-none bg-white shadow-sm dark:bg-slate-900">
                                    <CardContent className="p-4">
                                        <TrashedCard item={item} onUpdate={handleRefresh} />
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>
                                Página {items.current_page} de {items.last_page}
                            </span>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={items.current_page <= 1}
                                    onClick={() => handlePageChange(items.current_page - 1)}
                                >
                                    Anterior
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={items.current_page >= items.last_page}
                                    onClick={() => handlePageChange(items.current_page + 1)}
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
                        pagination={items}
                        search={search}
                        searchPlaceholder="Buscar en papelera..."
                        emptyMessage="No hay registros en la papelera"
                    />
                )}
            </div>
        </>
    );
}

TrashedSoftware.layout = (props: Props) => ({
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Software', href: '#' },
        { title: props.titulo, href: software.index({ tipo: props.slug }) },
        { title: 'Papelera' },
    ],
});
