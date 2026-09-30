// resources/js/pages/dashboard/components/PanelSoporte.tsx
// Bloques del dashboard fuera del inventario: pendientes, mesa de ayuda, solicitudes y licencias.
import { Link } from '@inertiajs/react';
import {
    AlarmClock,
    ArrowRight,
    CalendarClock,
    CheckCheck,
    ClipboardCheck,
    ClipboardList,
    Hand,
    Inbox,
    KeyRound,
    LifeBuoy,
    MessageCircleQuestion,
    Plus,
    Ticket as TicketIcon,
    UserCheck,
    type LucideIcon,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import tickets from '@/routes/soporte/tickets';
import solicitudes from '@/routes/soporte/solicitudes';
import licencias from '@/routes/licencias';
import {
    EstadoBadge,
    PrioridadBadge,
    haceCuanto,
} from '@/pages/soporte/tickets/components/badges';
import { EstadoSolicitudBadge } from '@/pages/soporte/solicitudes/components/comunes';
import {
    VigenciaBadge,
    formatFecha,
} from '@/pages/software/licencias/components/vigencia';
import type {
    EstadoTicket,
    PrioridadTicket,
} from '@/pages/soporte/tickets/types';
import type { EstadoSolicitud } from '@/pages/soporte/solicitudes/types';
import type { Vigencia } from '@/pages/software/licencias/types';
import type { PanelDashboard, TicketResumen } from '../types';

// ---------------------------------------------------------------
// Acciones rápidas (van en el hero)
// ---------------------------------------------------------------

export function AccionesRapidas({ panel }: { panel: PanelDashboard }) {
    if (!panel.acciones.crear_ticket && !panel.acciones.crear_solicitud)
        return null;

    return (
        <div className="flex flex-wrap gap-2">
            {panel.acciones.crear_ticket && (
                <Button asChild size="sm" className="shadow-sm">
                    <Link href={tickets.create()}>
                        <Plus className="mr-1.5 size-4" /> Nuevo ticket
                    </Link>
                </Button>
            )}
            {panel.acciones.crear_solicitud && (
                <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="bg-background/60"
                >
                    <Link href={solicitudes.create()}>
                        <ClipboardList className="mr-1.5 size-4" /> Nueva
                        solicitud de accesos
                    </Link>
                </Button>
            )}
        </div>
    );
}

// ---------------------------------------------------------------
// Pendientes: lo que espera una acción de esta persona
// ---------------------------------------------------------------

type Pendiente = {
    titulo: string;
    detalle: string;
    valor: number;
    href: string;
    icono: LucideIcon;
    tono: 'rojo' | 'ambar' | 'azul';
};

const TONOS: Record<Pendiente['tono'], string> = {
    rojo: 'border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300',
    ambar: 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-300',
    azul: 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-300',
};

export function Pendientes({ panel }: { panel: PanelDashboard }) {
    const { mios, soporte, solicitudesTi, licencias: lic } = panel;

    const todos: Pendiente[] = [
        {
            titulo: 'Solicitudes por aprobar',
            detalle: 'Esperan tu decisión',
            valor: mios.solicitudes_por_aprobar,
            href: solicitudes.index({ query: { vista: 'por_aprobar' } }).url,
            icono: ClipboardCheck,
            tono: 'ambar',
        },
        {
            titulo: 'Tickets esperan tu respuesta',
            detalle: 'TI te pidió información',
            valor: mios.tickets_esperando_respuesta,
            href: tickets.index({
                query: { vista: 'reportados', estado: ['esperando_usuario'] },
            }).url,
            icono: MessageCircleQuestion,
            tono: 'ambar',
        },
        {
            titulo: 'Tickets por confirmar',
            detalle: 'Resueltos: confirma o reabre',
            valor: mios.tickets_por_confirmar,
            href: tickets.index({
                query: { vista: 'reportados', estado: ['resuelto'] },
            }).url,
            icono: CheckCheck,
            tono: 'azul',
        },
        ...(soporte
            ? [
                  {
                      titulo: 'Tickets vencidos',
                      detalle: 'Pasaron su plazo de resolución',
                      valor: soporte.vencidos,
                      href: tickets.index({ query: { vista: 'vencidos' } }).url,
                      icono: AlarmClock,
                      tono: 'rojo' as const,
                  },
                  {
                      titulo: 'Tickets sin asignar',
                      detalle: 'Nadie los ha tomado',
                      valor: soporte.sin_asignar,
                      href: tickets.index({ query: { vista: 'sin_asignar' } })
                          .url,
                      icono: Hand,
                      tono: 'ambar' as const,
                  },
              ]
            : []),
        ...(solicitudesTi
            ? [
                  {
                      titulo: 'Solicitudes por atender',
                      detalle: 'Aprobadas, esperan a TI',
                      valor: solicitudesTi.por_atender,
                      href: solicitudes.index({ query: { vista: 'ti' } }).url,
                      icono: Inbox,
                      tono: 'azul' as const,
                  },
              ]
            : []),
        ...(lic
            ? [
                  {
                      titulo: 'Licencias vencidas',
                      detalle: 'Activas con la fecha pasada',
                      valor: lic.vencidas,
                      href: licencias.index({ query: { vigencia: 'vencida' } })
                          .url,
                      icono: KeyRound,
                      tono: 'rojo' as const,
                  },
                  {
                      titulo: 'Licencias por vencer',
                      detalle: 'En los próximos 30 días',
                      valor: lic.por_vencer,
                      href: licencias.index({
                          query: { vigencia: 'por_vencer' },
                      }).url,
                      icono: CalendarClock,
                      tono: 'ambar' as const,
                  },
              ]
            : []),
    ];
    const pendientes = todos.filter((p) => p.valor > 0);

    if (pendientes.length === 0) {
        return (
            <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300">
                <CheckCheck className="size-5 shrink-0" />
                Estás al día: no tienes nada pendiente.
            </div>
        );
    }

    return (
        <section className="space-y-3">
            <h2 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
                Pendiente de ti
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {pendientes.map((p) => (
                    <Link
                        key={p.titulo}
                        href={p.href}
                        className={cn(
                            'group flex items-center gap-3 rounded-xl border p-4 transition-shadow hover:shadow-md',
                            TONOS[p.tono],
                        )}
                    >
                        <p.icono className="size-8 shrink-0 opacity-80" />
                        <div className="min-w-0 flex-1">
                            <p className="text-2xl leading-none font-bold">
                                {p.valor}
                            </p>
                            <p className="mt-1 truncate text-sm font-medium">
                                {p.titulo}
                            </p>
                            <p className="truncate text-xs opacity-80">
                                {p.detalle}
                            </p>
                        </div>
                        <ArrowRight className="size-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                ))}
            </div>
        </section>
    );
}

// ---------------------------------------------------------------
// Listas
// ---------------------------------------------------------------

function EncabezadoCard({
    icono: Icono,
    titulo,
    href,
    textoEnlace = 'Ver todos',
}: {
    icono: LucideIcon;
    titulo: string;
    href?: string;
    textoEnlace?: string;
}) {
    return (
        <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
                <Icono className="size-4 text-primary" />
                {titulo}
            </CardTitle>
            {href && (
                <Link
                    href={href}
                    className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                    {textoEnlace} <ArrowRight className="size-3" />
                </Link>
            )}
        </CardHeader>
    );
}

function Vacio({ texto }: { texto: string }) {
    return (
        <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
            {texto}
        </p>
    );
}

function PlazoTexto({ iso }: { iso: string | null }) {
    if (!iso) return null;
    const vencido = new Date(iso).getTime() < Date.now();
    return (
        <span
            className={cn(
                'text-xs',
                vencido ? 'font-medium text-red-600' : 'text-muted-foreground',
            )}
        >
            {vencido ? 'Venció' : 'Vence'} {haceCuanto(iso)}
        </span>
    );
}

function ListaTickets({
    items,
    mostrarPlazo,
}: {
    items: TicketResumen[];
    mostrarPlazo?: boolean;
}) {
    return (
        <div className="divide-y rounded-lg border">
            {items.map((t) => (
                <Link
                    key={t.id}
                    href={tickets.show(t.id)}
                    className="flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-muted/50"
                >
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                            <span className="font-mono text-xs text-muted-foreground">
                                {t.codigo}
                            </span>{' '}
                            {t.titulo}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-2">
                            <EstadoBadge
                                estado={t.estado as EstadoTicket}
                                etiqueta={t.estado_label}
                            />
                            <PrioridadBadge
                                prioridad={t.prioridad as PrioridadTicket}
                                etiqueta={t.prioridad_label}
                            />
                            {mostrarPlazo ? (
                                <PlazoTexto iso={t.vence_resolucion_at} />
                            ) : (
                                t.actualizado_at && (
                                    <span className="text-xs text-muted-foreground">
                                        {haceCuanto(t.actualizado_at)}
                                    </span>
                                )
                            )}
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
}

export function MisTickets({ panel }: { panel: PanelDashboard }) {
    const { mios } = panel;
    return (
        <Card className="shadow-sm">
            <EncabezadoCard
                icono={TicketIcon}
                titulo={`Mis tickets activos (${mios.tickets_activos})`}
                href={tickets.index({ query: { vista: 'reportados' } }).url}
            />
            <CardContent>
                {mios.tickets.length ? (
                    <ListaTickets items={mios.tickets} />
                ) : (
                    <Vacio texto="No tienes tickets abiertos." />
                )}
            </CardContent>
        </Card>
    );
}

export function MisSolicitudes({ panel }: { panel: PanelDashboard }) {
    const { mios } = panel;
    return (
        <Card className="shadow-sm">
            <EncabezadoCard
                icono={ClipboardList}
                titulo={`Mis solicitudes (${mios.solicitudes_en_curso} en curso)`}
                href={solicitudes.index({ query: { vista: 'mias' } }).url}
                textoEnlace="Ver todas"
            />
            <CardContent>
                {mios.solicitudes.length ? (
                    <div className="divide-y rounded-lg border">
                        {mios.solicitudes.map((s) => (
                            <Link
                                key={s.id}
                                href={solicitudes.show(s.id)}
                                className="flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-muted/50"
                            >
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium">
                                        <span className="font-mono text-xs text-muted-foreground">
                                            {s.codigo}
                                        </span>{' '}
                                        {s.persona}
                                    </p>
                                    {s.creada_at && (
                                        <p className="text-xs text-muted-foreground">
                                            {haceCuanto(s.creada_at)}
                                        </p>
                                    )}
                                </div>
                                <EstadoSolicitudBadge
                                    estado={s.estado as EstadoSolicitud}
                                    etiqueta={s.estado_label}
                                />
                            </Link>
                        ))}
                    </div>
                ) : (
                    <Vacio texto="Aún no has hecho solicitudes de accesos o equipos." />
                )}
            </CardContent>
        </Card>
    );
}

// ---------------------------------------------------------------
// Mesa de ayuda (quien atiende tickets)
// ---------------------------------------------------------------

function Indicador({
    etiqueta,
    valor,
    icono: Icono,
    alerta,
}: {
    etiqueta: string;
    valor: number;
    icono: LucideIcon;
    alerta?: boolean;
}) {
    return (
        <div className="rounded-lg border bg-muted/30 p-3">
            <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground">
                    {etiqueta}
                </span>
                <Icono
                    className={cn(
                        'size-4',
                        alerta && valor > 0
                            ? 'text-red-500'
                            : 'text-muted-foreground',
                    )}
                />
            </div>
            <p
                className={cn(
                    'mt-1 text-2xl font-bold',
                    alerta && valor > 0 && 'text-red-600',
                )}
            >
                {valor}
            </p>
        </div>
    );
}

export function MesaDeAyuda({ panel }: { panel: PanelDashboard }) {
    const soporte = panel.soporte;
    if (!soporte) return null;

    return (
        <Card className="shadow-sm">
            <EncabezadoCard
                icono={LifeBuoy}
                titulo="Mesa de ayuda"
                href={tickets.index().url}
            />
            <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                    <Indicador
                        etiqueta="Abiertos"
                        valor={soporte.abiertos}
                        icono={TicketIcon}
                    />
                    <Indicador
                        etiqueta="Sin asignar"
                        valor={soporte.sin_asignar}
                        icono={Hand}
                    />
                    <Indicador
                        etiqueta="Vencidos"
                        valor={soporte.vencidos}
                        icono={AlarmClock}
                        alerta
                    />
                    <Indicador
                        etiqueta="Asignados a mí"
                        valor={soporte.mis_asignados}
                        icono={UserCheck}
                    />
                    <Indicador
                        etiqueta="Creados hoy"
                        valor={soporte.creados_hoy}
                        icono={Plus}
                    />
                    <Indicador
                        etiqueta="Resueltos (7 días)"
                        valor={soporte.resueltos_semana}
                        icono={CheckCheck}
                    />
                </div>
                {panel.solicitudesTi && (
                    <p className="text-xs text-muted-foreground">
                        Solicitudes de accesos:{' '}
                        <strong className="text-foreground">
                            {panel.solicitudesTi.por_atender}
                        </strong>{' '}
                        aprobadas por atender ·{' '}
                        <strong className="text-foreground">
                            {panel.solicitudesTi.en_atencion}
                        </strong>{' '}
                        en atención
                    </p>
                )}
                <div>
                    <div className="mb-2 flex items-center justify-between">
                        <p className="text-sm font-semibold">Mi cola</p>
                        <Link
                            href={tickets.index({
                                query: { vista: 'asignados' },
                            })}
                            className="text-xs font-medium text-primary hover:underline"
                        >
                            Ver mis asignados
                        </Link>
                    </div>
                    {soporte.cola.length ? (
                        <ListaTickets items={soporte.cola} mostrarPlazo />
                    ) : (
                        <Vacio texto="No tienes tickets asignados." />
                    )}
                </div>
            </CardContent>
        </Card>
    );
}

// ---------------------------------------------------------------
// Licencias
// ---------------------------------------------------------------

export function LicenciasResumen({ panel }: { panel: PanelDashboard }) {
    const lic = panel.licencias;
    if (!lic) return null;

    return (
        <Card className="shadow-sm">
            <EncabezadoCard
                icono={KeyRound}
                titulo="Licencias de software"
                href={licencias.index().url}
                textoEnlace="Ver licencias"
            />
            <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                    <Indicador
                        etiqueta="Por vencer"
                        valor={lic.por_vencer}
                        icono={CalendarClock}
                    />
                    <Indicador
                        etiqueta="Vencidas"
                        valor={lic.vencidas}
                        icono={AlarmClock}
                        alerta
                    />
                    <Indicador
                        etiqueta="Equipos sin licencia"
                        valor={lic.instalaciones_sin_licencia}
                        icono={KeyRound}
                        alerta
                    />
                </div>
                {lic.proximas.length ? (
                    <div className="divide-y rounded-lg border">
                        {lic.proximas.map((l) => (
                            <div
                                key={l.id}
                                className="flex items-center justify-between gap-3 px-3 py-2.5"
                            >
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium">
                                        {l.software}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {formatFecha(l.fecha_vencimiento)}
                                    </p>
                                </div>
                                <VigenciaBadge
                                    vigencia={l.vigencia as Vigencia}
                                />
                            </div>
                        ))}
                    </div>
                ) : (
                    <Vacio texto="Ninguna licencia vence en los próximos 30 días." />
                )}
            </CardContent>
        </Card>
    );
}
