// resources/js/pages/dashboard/index.tsx
import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import { Badge } from '@/components/ui/badge';
import { StatsCards } from './components/StatsCards';
import { DistribucionPorTipo } from './components/DistribucionPorTipo';
import { EquiposList } from './components/EquiposList';
import { EquiposPorEstado, abrirEstado } from './components/EquiposPorEstado';
import { AccionesRapidas, LicenciasResumen, MesaDeAyuda, MisSolicitudes, MisTickets, Pendientes } from './components/PanelSoporte';
import type { DashboardProps } from './types';
import { Package, Sparkles, Briefcase, Mail } from 'lucide-react';
import { useState } from 'react';

export default function Dashboard({
    asignaciones = [],
    estadisticas = {
        total_equipos: 0,
        total_equipos_global: 0,
        equipos_activos: 0,
        equipos_asignados: 0,
        equipos_disponibles: 0,
        equipos_reservados: 0,
        equipos_mantenimiento: 0,
        equipos_inactivos: 0,
        equipos_inoperativos: 0,
        equipos_reparacion: 0,
        tipos_equipos: {},
        equipos_disponibles_por_tipo: {},
        equipos_asignados_por_tipo: {},
        equipos_reservados_por_tipo: {},
        equipos_mantenimiento_por_tipo: {},
        equipos_inactivos_por_tipo: {},
        equipos_inoperativos_por_tipo: {},
        equipos_reparacion_por_tipo: {},
    },
    usuario = null,
    permisos = { ver_inventario_global: false },
    panel,
    detalleEstado = null,
}: DashboardProps) {
    const [tipoFiltro, setTipoFiltro] = useState<string | null>(null);

    const tiposEntries = Object.entries(estadisticas.tipos_equipos);
    const asignacionesFiltradas = tipoFiltro
        ? asignaciones.filter(a => a.equipo?.tipo_activo?.nombre === tipoFiltro)
        : asignaciones;

    const fechaHoy = new Date().toLocaleDateString('es-PE', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    const iniciales = usuario
        ? `${usuario.nombres?.[0] || ''}${usuario.apellidos?.[0] || ''}`.toUpperCase()
        : '?';

    // ✅ Switch maestro de visibilidad
    const esInventarioGlobal = permisos.ver_inventario_global;

    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4 md:p-6 lg:p-8">

                {/* ========== HERO (visible para todos) ========== */}
                <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/5 via-background to-background p-6 md:p-8">
                    <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
                    <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-primary/5 blur-3xl" />

                    <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
                            {usuario && (
                                <div className="relative shrink-0">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/60 text-xl font-bold text-primary-foreground shadow-lg">
                                        {iniciales}
                                    </div>
                                    <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-background bg-emerald-500" />
                                </div>
                            )}

                            <div className="space-y-1.5">
                                <div className="flex items-center gap-2">
                                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                                    <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                                        {esInventarioGlobal ? 'Panel de control · TI' : 'Mi panel'}
                                    </span>
                                </div>
                                <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                                    Hola, {usuario?.nombres} {usuario?.apellidos}
                                </h1>
                                {usuario && (
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                                        {usuario.cargo && (
                                            <span className="flex items-center gap-1">
                                                <Briefcase className="h-3 w-3" />
                                                {usuario.cargo}
                                            </span>
                                        )}
                                        <span className="flex items-center gap-1">
                                            <Mail className="h-3 w-3" />
                                            {usuario.correo}
                                        </span>
                                    </div>
                                )}
                                <p className="pt-1 text-xs capitalize text-muted-foreground/80">
                                    {fechaHoy}
                                </p>
                                <div className="pt-2">
                                    <AccionesRapidas panel={panel} />
                                </div>
                            </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-3 rounded-xl border bg-background/60 px-5 py-3 backdrop-blur-sm">
                            <div className="rounded-lg bg-primary/10 p-2.5">
                                <Package className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                                    {esInventarioGlobal ? 'Inventario total' : 'Mis equipos'}
                                </p>
                                <p className="text-2xl font-bold leading-none">
                                    {esInventarioGlobal 
                                        ? estadisticas.total_equipos_global   // ← 983 global
                                        : estadisticas.total_equipos          // ← personal
                                    }
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ========== PENDIENTES, MESA DE AYUDA, SOLICITUDES Y LICENCIAS ========== */}
                <Pendientes panel={panel} />

                <MesaDeAyuda panel={panel} />

                <div className="grid gap-4 lg:grid-cols-2">
                    <MisTickets panel={panel} />
                    <MisSolicitudes panel={panel} />
                </div>

                <LicenciasResumen panel={panel} />

                {/* ========== BLOQUE SOLO PARA ROLES TI/ADMIN ========== */}
                {esInventarioGlobal && (
                    <>
                        <div className="flex items-center gap-2">
                            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                                Inventario global de la empresa
                            </h2>
                            <Badge variant="outline" className="font-normal text-[10px]">
                                Solo TI
                            </Badge>
                        </div>

                        <StatsCards
                            estadisticas={estadisticas}
                            seleccionado={detalleEstado?.estado ?? null}
                            onSeleccionar={(estado) => abrirEstado(detalleEstado?.estado === estado ? null : estado)}
                        />

                        {detalleEstado && <EquiposPorEstado key={detalleEstado.estado} detalle={detalleEstado} />}

                        <DistribucionPorTipo estadisticas={estadisticas} />
                    </>
                )}

                {/* ========== LISTA DE EQUIPOS (visible para todos) ========== */}
                <section className="space-y-4">
                    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                        <div>
                            <h2 className="text-lg font-semibold tracking-tight">Mis equipos asignados</h2>
                            <p className="text-sm text-muted-foreground">
                                {asignaciones.length === 0
                                    ? 'Aún no tienes equipos a tu cargo.'
                                    : `${asignaciones.length} ${asignaciones.length === 1 ? 'equipo a tu cargo' : 'equipos a tu cargo'}`}
                            </p>
                        </div>

                        {/* Filtro por tipo (solo si hay más de uno) */}
                        {tiposEntries.length > 1 && (
                            <div className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg border bg-muted/40 p-1 md:self-auto">
                                {[['Todos', asignaciones.length] as const, ...tiposEntries].map(([tipo, count]) => {
                                    const valor = tipo === 'Todos' ? null : tipo;
                                    const activo = tipoFiltro === valor;
                                    return (
                                        <button
                                            key={tipo}
                                            type="button"
                                            onClick={() => setTipoFiltro(valor)}
                                            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                                                activo ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                                            }`}
                                        >
                                            {tipo}
                                            <span className="ml-1.5 tabular-nums text-muted-foreground">{count}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    <EquiposList asignaciones={asignacionesFiltradas} />
                </section>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};