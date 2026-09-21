// resources/js/pages/inventario/sistemas-operativos/trashed/index.tsx

import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PaginatedResponse } from '@/types/pagination';
import { useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { useServerTable } from '@/hooks/use-server-table';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { SistemaOperativo } from '../types/types';
import { TrashedCard } from './components/TrashedCard';
import { trashedColumns } from './components/columns';

interface Props {
    sistemasOperativos: PaginatedResponse<SistemaOperativo>;
    search?: string;
}

export default function TrashedSistemasOperativos({ sistemasOperativos, search }: Props) {
    usePermissionGuard();
    const [refreshKey, setRefreshKey] = useState(0);
    const isMobile = useIsMobile();

    const handleRefresh = () => setRefreshKey((prev) => prev + 1);

    const { searchTerm, handleSearch, handlePageChange } = useServerTable({
        path: sistemasOperativos.path,
        search,
        only: ['sistemasOperativos', 'search'],
    });

    return (
        <>
            <Head title="Papelera - Sistemas Operativos" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Header */}
                <div className="flex items-center gap-3">
                    <Link href={inventario.sistemasOperativos.index()}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold">Papelera</h1>
                        <p className="text-muted-foreground">
                            Administra los sistemas operativos eliminados
                        </p>
                    </div>
                </div>

                {isMobile ? (
                    // 👇 VISTA MÓVIL
                    <div className="flex flex-col gap-3">
                        <Input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => handleSearch(e.target.value)}
                            placeholder="Buscar en papelera..."
                            className="h-10"
                        />

                        <div className="flex flex-col gap-2">
                            {sistemasOperativos.data.map((so) => (
                                <Card
                                    key={so.id}
                                    className="bg-white border-none shadow-sm rounded-lg dark:bg-slate-900"
                                >
                                    <CardContent className="p-4">
                                        <TrashedCard
                                            sistemaOperativo={so}
                                            onUpdate={handleRefresh}
                                        />
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>
                                Página {sistemasOperativos.current_page} de{' '}
                                {sistemasOperativos.last_page}
                            </span>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={sistemasOperativos.current_page <= 1}
                                    onClick={() =>
                                        handlePageChange(sistemasOperativos.current_page - 1)
                                    }
                                >
                                    Anterior
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={
                                        sistemasOperativos.current_page >=
                                        sistemasOperativos.last_page
                                    }
                                    onClick={() =>
                                        handlePageChange(sistemasOperativos.current_page + 1)
                                    }
                                >
                                    Siguiente
                                </Button>
                            </div>
                        </div>
                    </div>
                ) : (
                    // 👇 VISTA DESKTOP
                    <div className="hidden md:block">
                        <DataTableWithPagination
                            key={refreshKey}
                            columns={trashedColumns({ onUpdate: handleRefresh })}
                            pagination={sistemasOperativos}
                            search={search}
                            searchPlaceholder="Buscar en papelera..."
                            emptyMessage="No hay sistemas operativos en la papelera"
                        />
                    </div>
                )}
            </div>
        </>
    );
}

TrashedSistemasOperativos.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Sistemas Operativos', href: inventario.sistemasOperativos.index() },
        { title: 'Papelera' },
    ],
};