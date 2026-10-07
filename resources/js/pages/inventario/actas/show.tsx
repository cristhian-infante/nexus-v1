    // resources/js/pages/inventario/actas/show.tsx
    import { Head, Link } from '@inertiajs/react';
    import { dashboard } from '@/routes';
    import actasRoutes from '@/routes/inventario/actas';
    import { Button } from '@/components/ui/button';
    import { Card } from '@/components/ui/card';
    import { ArrowLeft, CheckCircle2, XCircle, RefreshCw, MessageSquare, Printer } from 'lucide-react';
    import { useState } from 'react';
    import { usePermissions } from '@/hooks/use-permissions';
    import { AprobarDialog } from './components/AprobarDialog';
    import { RechazarDialog } from './components/RechazarDialog';
    import { RegenerarDialog } from './components/RegenerarDialog';
    import { EstadoBadge } from './components/EstadoBadge';
    import { TipoBadge } from './components/TipoBadge';
    import { ActaEvidencias } from './components/ActaEvidencias';
    import { ActaFirmas } from './components/ActaFirmas';
    import { ActaChecklist } from './components/ActaChecklist';
    import { ActaDevolucion } from './components/ActaDevolucion';
    import { ActaVenta, AnularVentaButton } from './components/ActaVenta';
    import { ActaInfoCard } from './components/ActaInfoCard';
    import { ActaFactsStrip } from './components/ActaFactsStrip';
    import { ActaTimeline } from './components/ActaTimeline';
    import { Acta } from './types/types';

    interface Props {
        acta: Acta;
    }

    export default function ActaShow({ acta }: Props) {
        const { can } = usePermissions();
        const [aprobarOpen, setAprobarOpen] = useState(false);
        const [rechazarOpen, setRechazarOpen] = useState(false);
        const [regenerarOpen, setRegenerarOpen] = useState(false);

        const estaPendiente = acta.estado_aprobacion === 'PENDIENTE';
        const estaRechazada = acta.estado_aprobacion === 'RECHAZADO';

        return (
            <>
                <Head title={`Acta ${acta.codigo_documento}`} />

                <div className="flex h-full flex-1 flex-col gap-4 overflow-hidden rounded-xl p-4">
                    {/* ═══════════════════════════════════════════════
                        HEADER
                    ═══════════════════════════════════════════════ */}
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex items-start gap-3 min-w-0">
                            <Link href={actasRoutes.index()}>
                                <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                                    <ArrowLeft className="h-4 w-4" />
                                </Button>
                            </Link>
                            <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <h1 className="text-2xl font-bold font-mono truncate">
                                        {acta.codigo_documento}
                                    </h1>
                                    <TipoBadge tipo={acta.tipo_documento} />
                                    <EstadoBadge estado={acta.estado_aprobacion} />
                                    <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded font-mono">
                                        v{acta.version}
                                    </span>
                                </div>
                                <p className="text-sm text-muted-foreground mt-0.5">
                                    Creada el{' '}
                                    {new Date(acta.created_at).toLocaleDateString('es-PE', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                    })}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-2 flex-wrap lg:flex-nowrap shrink-0">
                            {can('inventario.actas.descargar-pdf') && (
                                <Button variant="outline" asChild>
                                    <a
                                        href={actasRoutes.pdf(acta.id).url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <Printer className="h-4 w-4 mr-2" />
                                        Imprimir
                                    </a>
                                </Button>
                            )}
                            {estaPendiente && (
                                <>
                                    <Button
                                        variant="outline"
                                        className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
                                        onClick={() => setRechazarOpen(true)}
                                    >
                                        <XCircle className="h-4 w-4 mr-2" />
                                        Rechazar
                                    </Button>
                                    <Button
                                        onClick={() => setAprobarOpen(true)}
                                        className="bg-emerald-600 hover:bg-emerald-700"
                                    >
                                        <CheckCircle2 className="h-4 w-4 mr-2" />
                                        Aprobar y firmar
                                    </Button>
                                </>
                            )}
                            {estaPendiente && acta.tipo_documento === 'VENTA' && can('inventario.equipos.vender') && (
                                <AnularVentaButton acta={acta} />
                            )}
                            {/* Una venta rechazada no se regenera: se registra una venta nueva */}
                            {estaRechazada && acta.tipo_documento !== 'VENTA' && can('inventario.actas.regenerar') && (
                                <Button
                                    onClick={() => setRegenerarOpen(true)}
                                    className="bg-amber-600 hover:bg-amber-700"
                                >
                                    <RefreshCw className="h-4 w-4 mr-2" />
                                    Regenerar acta
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* ═══════════════════════════════════════════════
                        VERSIÓN ANTERIOR
                    ═══════════════════════════════════════════════ */}
                    {acta.acta_anterior && (
                        <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 flex items-center gap-2">
                            <RefreshCw className="h-3.5 w-3.5 shrink-0" />
                            <span>
                                Esta acta reemplaza a la versión anterior:{' '}
                                <Link
                                    href={actasRoutes.show(acta.acta_anterior.id)}
                                    className="font-mono font-semibold underline"
                                >
                                    {acta.acta_anterior.codigo_documento}
                                </Link>
                            </span>
                        </div>
                    )}

                    {/* ═══════════════════════════════════════════════
                        FRANJA DE DATOS CLAVE
                    ═══════════════════════════════════════════════ */}
                    <ActaFactsStrip acta={acta} />

                    {/* ═══════════════════════════════════════════════
                        CONTENIDO: PRINCIPAL + SIDEBAR
                    ═══════════════════════════════════════════════ */}
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
                        {/* Columna principal */}
                        <div className="space-y-4 min-w-0">
                            <ActaInfoCard acta={acta} />

                            {acta.tipo_documento === 'DEVOLUCION' && <ActaDevolucion acta={acta} />}

                            {acta.tipo_documento === 'VENTA' && <ActaVenta acta={acta} />}

                            {acta.tipo_documento === 'ENTREGA' && (
                                <ActaChecklist checklist={acta.checklist_configuracion} />
                            )}

                            {(acta.observaciones_admin || acta.observaciones_usuario) && (
                                    <Card className="overflow-hidden">
                                        <div className="flex items-center gap-2.5 px-4 py-2.5 border-b">
                                            <MessageSquare className="h-4 w-4 text-muted-foreground" />
                                            <h3 className="text-sm font-semibold">Observaciones</h3>
                                        </div>
                                        <div className="p-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                                            {acta.observaciones_admin && (
                                                <div>
                                                    <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                                                        Administrador
                                                    </p>
                                                    <p className="text-xs leading-snug">
                                                        {acta.observaciones_admin}
                                                    </p>
                                                </div>
                                            )}
                                            {acta.observaciones_usuario && (
                                                <div>
                                                    <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                                                        Usuario
                                                    </p>
                                                    <p className="text-xs leading-snug">
                                                        {acta.observaciones_usuario}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </Card>
                                )}
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-4">
                            <ActaTimeline acta={acta} />
                            <ActaEvidencias evidencias={acta.evidencias ?? []} />
                            <ActaFirmas firmas={acta.firmas ?? []} />
                        </div>
                    </div>
                </div>

                {/* Dialogs */}
                <AprobarDialog acta={acta} open={aprobarOpen} onOpenChange={setAprobarOpen} />
                <RechazarDialog acta={acta} open={rechazarOpen} onOpenChange={setRechazarOpen} />
                <RegenerarDialog acta={acta} open={regenerarOpen} onOpenChange={setRegenerarOpen} />
            </>
        );
    }

    ActaShow.layout = (props: { acta: Acta }) => ({
        breadcrumbs: [
            { title: 'Dashboard', href: dashboard() },
            { title: 'Inventario', href: '#' },
            { title: 'Mis Actas', href: actasRoutes.index() },
            { title: `Acta ${props.acta.codigo_documento}`, href: '#' },
        ],
    });