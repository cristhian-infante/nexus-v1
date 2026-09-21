// resources/js/pages/seguridad/usuarios/Trashed.tsx

import { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';
import seguridad from '@/routes/seguridad';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { useIsMobile } from '@/hooks/use-mobile';
import { PaginatedResponse } from '@/types/pagination';
import { useServerTable } from '@/hooks/use-server-table';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { Usuario } from './types';
import { getTrashedColumns } from './components/trashed/columns';
import { TrashedCard } from './components/trashed/TrashedCard';

interface Props {
    usuarios: PaginatedResponse<Usuario>;
    search?: string;
}

export default function UsuariosTrashed({ usuarios, search }: Props) {
    usePermissionGuard();
    const [refreshKey, setRefreshKey] = useState(0);
    const isMobile = useIsMobile();

    const handleRefresh = () => setRefreshKey((prev) => prev + 1);

    const { searchTerm, handleSearch, handlePageChange } = useServerTable({
        path: usuarios.path,
        search,
        only: ['usuarios', 'search'],
    });

    return (
        <>
            <Head title="Papelera de Usuarios" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-3">
                        <Link href={seguridad.usuarios.index()}>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold">Papelera</h1>
                            <p className="text-muted-foreground">
                                Administra los usuarios eliminados
                            </p>
                        </div>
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
                            {usuarios.data.map((usuario) => (
                                <Card
                                    key={usuario.id}
                                    className="bg-white border-none shadow-sm rounded-lg"
                                >
                                    <CardContent className="p-4">
                                        <TrashedCard
                                            usuario={usuario}
                                            onUpdate={handleRefresh}
                                        />
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>
                                Página {usuarios.current_page} de {usuarios.last_page}
                            </span>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={usuarios.current_page <= 1}
                                    onClick={() => handlePageChange(usuarios.current_page - 1)}
                                >
                                    Anterior
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={usuarios.current_page >= usuarios.last_page}
                                    onClick={() => handlePageChange(usuarios.current_page + 1)}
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
                            columns={getTrashedColumns({ onUpdate: handleRefresh })}
                            pagination={usuarios}
                            search={search}
                            searchPlaceholder="Buscar usuarios eliminados..."
                            emptyMessage="No hay usuarios en la papelera"
                        />
                    </div>
                )}
            </div>
        </>
    );
}

UsuariosTrashed.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Seguridad', href: '#' },
        { title: 'Usuarios', href: seguridad.usuarios.index() },
        { title: 'Papelera' },
    ],
};