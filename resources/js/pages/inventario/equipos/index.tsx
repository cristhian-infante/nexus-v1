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
import { AlertTriangle, ChevronRight, FileSpreadsheet, Plus, Printer, Trash2 } from 'lucide-react';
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
    equiposMacPorCorregir: number;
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
    equiposMacPorCorregir,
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

    // Excel con todo el listado filtrado: misma búsqueda y filtros de la URL, sin la paginación
    const exportarExcel = () => {
        const query: Record<string, string> = {};
        new URLSearchParams(window.location.search).forEach((valor, clave) => {
            if (clave !== 'page') query[clave] = valor;
        });
        window.location.href = inventario.equipos.exportar.url({ query });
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
                {equipos.total > 0 && (
                    <Button variant="outline" onClick={exportarExcel}>
                        <FileSpreadsheet className="mr-2 h-4 w-4" />
                        Exportar Excel ({equipos.total})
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

                {/* Aviso: equipos con la MAC incompleta o repetida; lleva a la revisión para corregirlas */}
                {equiposMacPorCorregir > 0 && can('inventario.equipos.editar') && (
                    <Link
                        href={inventario.equipos.revisionMac()}
                        className="flex items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 transition-colors hover:bg-amber-100 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-950/70"
                    >
                        <AlertTriangle className="size-5 shrink-0 text-amber-600 dark:text-amber-400" />
                        <span className="flex-1">
                            <span className="font-semibold">
                                {equiposMacPorCorregir === 1
                                    ? 'Hay 1 equipo con la MAC por corregir.'
                                    : `Hay ${equiposMacPorCorregir} equipos con la MAC por corregir.`}
                            </span>{' '}
                            MAC incompletas o repetidas entre equipos. Haz clic para revisarlos y corregirlas.
                        </span>
                        <ChevronRight className="size-4 shrink-0" />
                    </Link>
                )}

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