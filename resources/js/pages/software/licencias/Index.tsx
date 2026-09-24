// resources/js/pages/software/licencias/Index.tsx
import { Head, Link } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Infinity as InfinityIcon, Plus, Trash2, XCircle } from 'lucide-react';
import { dashboard } from '@/routes';
import licencias from '@/routes/licencias';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { usePermissions } from '@/hooks/use-permissions';
import { useIsMobile } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import type { FilterConfig } from '@/types/filters';
import { cn } from '@/lib/utils';
import type { Licencia, LicenciasPageProps, Vigencia } from './types';
import { getColumns } from './components/Columns';
import LicenciaFormDialog from './components/LicenciaFormDialog';
import { LicenciaMobileCard } from './components/LicenciaMobileCard';
import { MobileFab } from './components/MobileFab';
import { OPCIONES_VIGENCIA } from './components/vigencia';

const TIPOS_SOFTWARE = [
    { value: 'sistema_operativo', label: 'Sistema operativo' },
    { value: 'antivirus', label: 'Antivirus' },
    { value: 'aplicacion', label: 'Aplicación' },
];

const RESUMEN: { vigencia: Vigencia; label: string; icono: typeof CheckCircle2; clase: string }[] = [
    { vigencia: 'vigente', label: 'Vigentes', icono: CheckCircle2, clase: 'text-emerald-600' },
    { vigencia: 'por_vencer', label: 'Por vencer', icono: AlertTriangle, clase: 'text-amber-600' },
    { vigencia: 'vencida', label: 'Vencidas', icono: XCircle, clase: 'text-red-600' },
    { vigencia: 'sin_vencimiento', label: 'Perpetuas', icono: InfinityIcon, clase: 'text-slate-500' },
];

// Vista móvil: misma card que el resto de módulos de software
const renderCard = (l: Licencia) => <LicenciaMobileCard licencia={l} />;

export default function LicenciasIndex({ licencias: paginacion, countDeleted, search, filters, resumen, tiposLicencia, diasPorVencer }: LicenciasPageProps) {
    usePermissionGuard();
    const { can } = usePermissions();
    const isMobile = useIsMobile();
    const [crearOpen, setCrearOpen] = useState(false);
    const [dialogKey, setDialogKey] = useState(0);

    const columns = useMemo(() => getColumns(tiposLicencia), [tiposLicencia]);

    const filterFields: FilterConfig[] = [
        { key: 'vigencia', label: 'Vigencia', type: 'multiselect', options: OPCIONES_VIGENCIA, placeholder: 'Todas' },
        { key: 'tipo_licencia', label: 'Tipo de licencia', type: 'multiselect', options: tiposLicencia, placeholder: 'Todos los tipos' },
        { key: 'tipo_software', label: 'Tipo de software', type: 'multiselect', options: TIPOS_SOFTWARE, placeholder: 'Todos' },
    ];

    const abrirCrear = () => {
        setDialogKey((k) => k + 1);
        setCrearOpen(true);
    };

    return (
        <>
            <Head title="Licencias" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Licencias</h1>
                        <p className="text-muted-foreground">Claves, puestos y vencimientos del software de la empresa</p>
                    </div>
                    {/* En móvil estas acciones van en el FAB */}
                    <div className="hidden items-center gap-2 md:flex">
                        {can('inventario.licencias.ver-papelera') && countDeleted > 0 && (
                            <Link href={licencias.trashed()}>
                                <Button variant="outline">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Papelera ({countDeleted})
                                </Button>
                            </Link>
                        )}
                        {can('inventario.licencias.crear') && (
                            <Button onClick={abrirCrear}>
                                <Plus className="mr-2 h-4 w-4" />
                                Nueva licencia
                            </Button>
                        )}
                    </div>
                </div>

                {/* Resumen de licencias activas */}
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {RESUMEN.map(({ vigencia, label, icono: Icono, clase }) => (
                        <Card key={vigencia} className="py-0">
                            <CardContent className="flex items-center gap-3 p-3">
                                <Icono className={cn('h-5 w-5 shrink-0', clase)} />
                                <div>
                                    <div className="text-xl font-bold leading-none">{resumen[vigencia] ?? 0}</div>
                                    <div className="mt-1 text-xs text-muted-foreground">
                                        {label}
                                        {vigencia === 'por_vencer' && ` (≤ ${diasPorVencer} días)`}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <DataTableWithPagination
                    columns={columns}
                    pagination={paginacion}
                    search={search}
                    searchPlaceholder="Buscar por software, proveedor o factura..."
                    emptyMessage="No hay licencias registradas"
                    filters={filterFields}
                    initialFilters={filters}
                    showFilters
                    filtersTitle="Filtros de licencias"
                    filtersCompact
                    only={['licencias', 'filters', 'search', 'resumen', 'countDeleted']}
                    renderCard={renderCard}
                />
            </div>

            {isMobile && (
                <MobileFab
                    countDeleted={countDeleted}
                    canViewTrash={can('inventario.licencias.ver-papelera')}
                    canCreate={can('inventario.licencias.crear')}
                    onCreateClick={abrirCrear}
                />
            )}

            <LicenciaFormDialog key={dialogKey} open={crearOpen} onOpenChange={setCrearOpen} />
        </>
    );
}

LicenciasIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Software', href: '#' },
        { title: 'Licencias', href: licencias.index() },
    ],
};
