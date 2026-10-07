// resources/js/pages/inventario/actas/admin/index.tsx
import { Head, router } from '@inertiajs/react';
import { dashboard } from '@/routes';
import actasRoutes from '@/routes/inventario/actas';
import { PaginatedResponse } from '@/types/pagination';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { useServerTable } from '@/hooks/use-server-table';
import { useIsMobile } from '@/hooks/use-mobile';
import { MobilePageWrapper } from '@/components/shared/MobilePageWrapper';
import { useMobileList } from '@/hooks/use-mobile-list';
import { Card, CardContent } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Column } from './components/columns';
import { ActaAdminCard } from './components/ActaAdminCard';
import {
    Acta,
    EstadoAprobacion,
    FiltrosActas,
    StatsActas,
    TipoDocumento,
} from '../types/types';
import {
    CheckCircle2,
    Clock,
    FileText,
    XCircle,
} from 'lucide-react';

interface Props {
    actas: PaginatedResponse<Acta>;
    filtros: FiltrosActas;
    stats: StatsActas;
}

export default function ActasAdminIndex({ actas, filtros, stats }: Props) {
    const isMobile = useIsMobile();

    const { searchTerm, handleSearch, handlePageChange } = useServerTable({
        path: actas.path,
        search: filtros.buscar ?? '',
        only: ['actas', 'filtros', 'stats'],
    });

    const mobileList = useMobileList({
        path: actas.path,
        search: filtros.buscar ?? '',
        only: ['actas', 'filtros', 'stats'],
    });

    // ─── Cambio de filtros ───────────────────────────────────

    const updateFiltro = (key: keyof FiltrosActas, value: string | null) => {
        const nuevosFiltros = {
            ...filtros,
            [key]: value === 'todos' ? null : value,
        };

        router.get(actasRoutes.admin.index(), nuevosFiltros, {
            preserveScroll: true,
            preserveState: true,
            replace: true,
        });
    };

    // ─── Filtros (selects) ───────────────────────────────────

    const renderFiltros = () => (
        <div className="flex flex-wrap gap-2">
            <Select
                value={filtros.tipo_documento ?? 'todos'}
                onValueChange={(v) => updateFiltro('tipo_documento', v)}
            >
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Tipo" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="todos">Todos los tipos</SelectItem>
                    <SelectItem value="ENTREGA">Entrega</SelectItem>
                    <SelectItem value="DEVOLUCION">Devolución</SelectItem>
                    <SelectItem value="VENTA">Venta</SelectItem>
                </SelectContent>
            </Select>

            <Select
                value={filtros.estado_aprobacion ?? 'todos'}
                onValueChange={(v) => updateFiltro('estado_aprobacion', v)}
            >
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="todos">Todos los estados</SelectItem>
                    <SelectItem value="PENDIENTE">Pendiente</SelectItem>
                    <SelectItem value="APROBADO">Aprobado</SelectItem>
                    <SelectItem value="RECHAZADO">Rechazado</SelectItem>
                </SelectContent>
            </Select>
        </div>
    );

    // ─── Stats cards ─────────────────────────────────────────

    const renderStats = () => {
        const items = [
            {
                label: 'Pendientes',
                value: stats.pendientes,
                icon: Clock,
                color: 'text-amber-600',
                bg: 'bg-amber-50',
            },
            {
                label: 'Aprobadas',
                value: stats.aprobadas,
                icon: CheckCircle2,
                color: 'text-emerald-600',
                bg: 'bg-emerald-50',
            },
            {
                label: 'Rechazadas',
                value: stats.rechazadas,
                icon: XCircle,
                color: 'text-red-600',
                bg: 'bg-red-50',
            },
            {
                label: 'Total',
                value: stats.total,
                icon: FileText,
                color: 'text-primary',
                bg: 'bg-primary/10',
            },
        ];

        return (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {items.map((item) => {
                    const Icon = item.icon;
                    return (
                        <Card key={item.label}>
                            <CardContent className="p-4">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${item.bg}`}>
                                        <Icon className={`h-4 w-4 ${item.color}`} />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold">{item.value}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {item.label}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        );
    };

    return (
        <>
            <Head title="Todas las Actas" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-hidden rounded-xl p-4">
                {/* Encabezado */}
                <div className="flex flex-col gap-3">
                    <div>
                        <h1 className="text-2xl font-bold">Todas las Actas</h1>
                        <p className="text-muted-foreground">
                            Supervisa todas las actas de entrega y devolución del sistema
                        </p>
                    </div>
                </div>

                {/* Stats */}
                {renderStats()}

                {/* Filtros */}
                {renderFiltros()}

                {/* Contenido */}
                <MobilePageWrapper
                    data={actas.data}
                    searchTerm={mobileList.searchTerm}
                    onSearchChange={mobileList.handleSearch}
                    onPageChange={mobileList.handlePageChange}
                    currentPage={actas.current_page}
                    lastPage={actas.last_page}
                    renderItem={(acta) => <ActaAdminCard acta={acta} />}
                    searchPlaceholder="Buscar por código, equipo o persona..."
                    emptyMessage="No hay actas para mostrar"
                    desktopComponent={
                        <DataTableWithPagination
                            columns={Column()}
                            pagination={actas}
                            search={searchTerm}
                            onSearchChange={handleSearch}
                            onPageChange={handlePageChange}
                            searchPlaceholder="Buscar por código, equipo o persona..."
                            emptyMessage="No hay actas para mostrar"
                        />
                    }
                />
            </div>
        </>
    );
}

ActasAdminIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Mis Actas', href: actasRoutes.index() },
        { title: 'Panel Admin', href: actasRoutes.admin.index() },
    ],
};