// resources/js/pages/inventario/equipos/index.tsx
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import type { PaginatedResponse } from '@/types/pagination';
import type { FilterConfig, FilterValues } from '@/types/filters';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { columns } from './components/datatable/Columns';
import { Head, router, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { usePermissions } from '@/hooks/use-permissions';
import { useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { toast } from 'sonner';
import { Plus, Printer, Trash2 } from 'lucide-react';
import { ScannerModal } from '@/components/ui/scanner-modal';
// Interfaces
import type { Equipo, Fabricante, TipoActivo, Modelo, Sede, Empresa, Proveedor } from './types';

// Componentes y helpers extraídos
import { renderEquipoCard, mobileExpandContent } from './components/info/EquipoCard';
import { MobileFab } from './components/MobileFab';
import { getFilterFields } from './components/info/FilterFields';
import { ImprimirEtiquetasDialog } from './components/etiquetas/ImprimirEtiquetasDialog';

interface Props {
    equipos: PaginatedResponse<Equipo>;
    search: string;
    filters: FilterValues;
    fabricantes: Fabricante[];
    tipoActivos: TipoActivo[];
    modelos: Modelo[];
    empresas: Empresa[];
    sedes: Sede[];
    proveedores: Proveedor[];
    countDeleted: number;
}

export default function EquiposIndex({
    equipos,
    search,
    filters,
    fabricantes,
    tipoActivos,
    modelos,
    empresas,
    proveedores,
    sedes,
    countDeleted,
}: Props) {
    usePermissionGuard();
    const { can } = usePermissions();
    const [scannerOpen, setScannerOpen] = useState(false);
    const isMobile = useIsMobile();

    const handleScan = (result: string) => {
        const cleanEtiqueta = result.trim();
        if (!cleanEtiqueta) return;

        // Navega directamente; Laravel se encarga de buscarlo en toda la base de datos
        router.visit(inventario.equipos.show(cleanEtiqueta));
    };

    const filterFields = getFilterFields({
        tipoActivos, fabricantes, modelos, empresas, proveedores, sedes
    });

    // Imprime las etiquetas de todo el listado filtrado (no solo la página actual).
    // Los filtros activos ya están en la URL (use-server-table), así que se reenvían tal cual.
    const [etiquetasQuery, setEtiquetasQuery] = useState<Record<string, string> | null>(null);
    const imprimirEtiquetasFiltradas = () => {
        const query: Record<string, string> = { filtrados: '1' };
        new URLSearchParams(window.location.search).forEach((valor, clave) => {
            if (clave !== 'page') query[clave] = valor;
        });
        setEtiquetasQuery(query);
    };

    const renderDesktopActions = () => {
        return (
            <div className="hidden md:flex items-center gap-2">
                {can('inventario.equipos.ver-detalle') && equipos.total > 0 && (
                    <Button variant="outline" onClick={imprimirEtiquetasFiltradas}>
                        <Printer className="mr-2 h-4 w-4" />
                        Imprimir etiquetas ({equipos.total})
                    </Button>
                )}
                {can('inventario.equipos.ver-papelera') && countDeleted > 0 && (
                    <Link href={inventario.equipos.trashed()}>
                        <Button variant="outline">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Papelera ({countDeleted})
                        </Button>
                    </Link>
                )}
                {can('inventario.equipos.crear') && (
                    <Link href={inventario.equipos.create()}>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Nuevo Equipo
                        </Button>
                    </Link>
                )}
            </div>
        );
    };

    return (
        <>
            <Head title="Equipos" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-hidden rounded-xl p-4 md:p-6">

                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Equipos</h1>
                        <p className="text-muted-foreground">
                            Administra los equipos de tu inventario
                        </p>
                    </div>
                    {renderDesktopActions()}
                </div>

                <DataTableWithPagination
                    columns={columns}
                    pagination={equipos}
                    search={search}
                    searchPlaceholder="Buscar equipos..."
                    emptyMessage="No se encontraron equipos"
                    filters={filterFields}
                    initialFilters={filters}
                    showFilters
                    filtersTitle="Filtros de equipos"
                    filtersCompact
                    only={['equipos', 'filters', 'fabricantes', 'modelos', 'sedes', 'empresas', 'proveedores']}

                    renderCard={renderEquipoCard}
                    mobileExpandable={true}
                    mobileExpandContent={mobileExpandContent}
                />
            </div>

            {etiquetasQuery && (
                <ImprimirEtiquetasDialog
                    open
                    onOpenChange={(abierto) => !abierto && setEtiquetasQuery(null)}
                    query={etiquetasQuery}
                />
            )}

            {/* Componente de FAB aislado */}
            {isMobile && (
                <MobileFab
                    countDeleted={countDeleted}
                    canViewTrash={can('inventario.equipos.ver-papelera')}
                    canCreate={can('inventario.equipos.crear')}
                    onScanClick={() => setScannerOpen(true)}
                />
            )}

            <ScannerModal
                open={scannerOpen}
                onOpenChange={setScannerOpen}
                onScan={handleScan}
                onError={(error) => toast.error(error)}
            />
        </>
    );
}

EquiposIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Equipos', href: inventario.equipos.index() },
    ],
};