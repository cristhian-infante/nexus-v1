// resources/js/pages/soporte/solicitudes/Show.tsx
import { Form, Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import {
    ArrowLeft,
    Ban,
    Check,
    CircleCheckBig,
    ClipboardCheck,
    FileText,
    Hand,
    Link2,
    Unlink,
    X,
} from 'lucide-react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import solicitudes from '@/routes/soporte/solicitudes';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { useConfirmStore } from '@/stores/useConfirmStore';
import { cn } from '@/lib/utils';
import { AvatarPersona, Fecha, fechaHora } from '../tickets/components/badges';
import type {
    HistorialSolicitud,
    SolicitudDetalle,
    SolicitudesShowProps,
} from './types';
import { BLOQUES, EstadoSolicitudBadge } from './components/comunes';

// =========================================================
//  Recorrido
// =========================================================

type Paso = {
    titulo: string;
    quien: string | null;
    fecha: string | null;
    estado: 'hecho' | 'actual' | 'pendiente' | 'rechazado' | 'omitido';
};

function pasos(s: SolicitudDetalle): Paso[] {
    const rechazada = s.estado === 'rechazada';
    const cancelada = s.estado === 'cancelada';
    const conJefe = !!s.jefe;

    const lista: Paso[] = [
        {
            titulo: 'Enviada',
            quien: s.solicitante,
            fecha: s.created_at,
            estado: 'hecho',
        },
    ];

    if (conJefe) {
        lista.push({
            titulo: 'Jefe',
            quien: s.jefe,
            fecha: s.aprobada_jefe_at,
            estado: s.aprobada_jefe_at
                ? 'hecho'
                : s.estado === 'pend_jefe'
                  ? rechazada || cancelada
                      ? 'rechazado'
                      : 'actual'
                  : rechazada
                    ? 'rechazado'
                    : 'pendiente',
        });
    }

    lista.push({
        titulo: s.autoaprobada ? 'Gerencia (su propia área)' : 'Gerencia',
        quien: s.gerente,
        fecha: s.aprobada_gerente_at,
        estado: s.aprobada_gerente_at
            ? 'hecho'
            : s.estado === 'pend_gerencia'
              ? 'actual'
              : rechazada && (!conJefe || s.aprobada_jefe_at)
                ? 'rechazado'
                : 'pendiente',
    });

    lista.push({
        titulo: 'Atención de TI',
        quien: s.tecnico,
        fecha: s.en_atencion_at,
        estado:
            s.estado === 'completada'
                ? 'hecho'
                : ['aprobada', 'en_atencion'].includes(s.estado)
                  ? 'actual'
                  : 'pendiente',
    });

    lista.push({
        titulo: 'Completada',
        quien: null,
        fecha: s.completada_at,
        estado: s.estado === 'completada' ? 'hecho' : 'pendiente',
    });

    return lista;
}

function Recorrido({ solicitud }: { solicitud: SolicitudDetalle }) {
    return (
        <ol className="grid gap-3 sm:auto-cols-fr sm:grid-flow-col">
            {pasos(solicitud).map((p, i) => (
                <li
                    key={i}
                    className="flex items-start gap-2.5 sm:flex-col sm:items-center sm:text-center"
                >
                    <span
                        className={cn(
                            'flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold',
                            p.estado === 'hecho' &&
                                'border-primary bg-primary text-primary-foreground',
                            p.estado === 'actual' &&
                                'border-primary bg-background text-primary ring-4 ring-primary/15',
                            p.estado === 'rechazado' &&
                                'border-red-500 bg-red-500 text-white',
                            p.estado === 'pendiente' &&
                                'border-muted-foreground/25 text-muted-foreground',
                        )}
                    >
                        {p.estado === 'hecho' ? (
                            <Check className="size-3.5" strokeWidth={3} />
                        ) : p.estado === 'rechazado' ? (
                            <X className="size-3.5" strokeWidth={3} />
                        ) : (
                            i + 1
                        )}
                    </span>
                    <div className="min-w-0">
                        <p
                            className={cn(
                                'text-xs font-semibold',
                                p.estado === 'actual'
                                    ? 'text-foreground'
                                    : 'text-muted-foreground',
                            )}
                        >
                            {p.titulo}
                        </p>
                        {p.quien && (
                            <p className="truncate text-xs text-muted-foreground">
                                {p.quien}
                            </p>
                        )}
                        {p.fecha && p.estado === 'hecho' && (
                            <p
                                className="text-[11px] text-muted-foreground"
                                suppressHydrationWarning
                            >
                                {fechaHora(p.fecha)}
                            </p>
                        )}
                    </div>
                </li>
            ))}
        </ol>
    );
}

// =========================================================
//  Piezas
// =========================================================

const ACCIONES: Record<string, string> = {
    creada: 'envió la solicitud',
    aprobada_jefe: 'aprobó como jefe',
    aprobada_gerente: 'aprobó como gerente',
    rechazada: 'rechazó la solicitud',
    cancelada: 'canceló la solicitud',
    en_atencion: 'tomó la solicitud',
    completada: 'completó la solicitud',
    asignacion_vinculada: 'vinculó una asignación',
    asignacion_desvinculada: 'desvinculó una asignación',
};

function Dato({
    etiqueta,
    valor,
}: {
    etiqueta: string;
    valor: React.ReactNode;
}) {
    if (!valor) return null;
    return (
        <div>
            <dt className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                {etiqueta}
            </dt>
            <dd className="mt-0.5 text-sm">{valor}</dd>
        </div>
    );
}

function Chips({ items }: { items: string[] }) {
    return (
        <div className="flex flex-wrap gap-1.5">
            {items.map((x) => (
                <span
                    key={x}
                    className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium"
                >
                    {x}
                </span>
            ))}
        </div>
    );
}

function Pedido({ solicitud }: { solicitud: SolicitudDetalle }) {
    const { bloques } = solicitud;

    return (
        <div className="grid gap-3 md:grid-cols-2">
            {(Object.keys(bloques) as (keyof typeof bloques)[]).map((clave) => {
                const b = bloques[clave];
                if (!b) return null;
                const { titulo, icono: Icono } = BLOQUES[clave];
                return (
                    <div
                        key={clave}
                        className="rounded-xl border bg-card p-4 shadow-xs"
                    >
                        <p className="mb-3 flex items-center gap-2 text-sm font-semibold">
                            <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <Icono className="size-4" />
                            </span>
                            {titulo}
                        </p>
                        <div className="space-y-2.5 text-sm">
                            {clave === 'correo' && bloques.correo && (
                                <>
                                    <Dato
                                        etiqueta="Tipo de cuenta"
                                        valor={bloques.correo.tipo}
                                    />
                                    {bloques.correo.licencias.length > 0 && (
                                        <Dato
                                            etiqueta="Licencias"
                                            valor={
                                                <Chips
                                                    items={
                                                        bloques.correo.licencias
                                                    }
                                                />
                                            }
                                        />
                                    )}
                                </>
                            )}
                            {clave === 'siga' && bloques.siga && (
                                <>
                                    <Dato
                                        etiqueta="Empresas"
                                        valor={
                                            <Chips
                                                items={bloques.siga.empresas}
                                            />
                                        }
                                    />
                                    <div>
                                        <p className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                                            Módulos
                                        </p>
                                        <ul className="mt-1 divide-y rounded-lg border">
                                            {bloques.siga.accesos.map((a) => (
                                                <li
                                                    key={a.modulo}
                                                    className="flex items-center justify-between px-3 py-1.5 text-xs"
                                                >
                                                    <span>{a.modulo}</span>
                                                    <span className="font-medium text-muted-foreground">
                                                        {a.permiso}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </>
                            )}
                            {clave === 'sap' && bloques.sap && (
                                <>
                                    <Dato
                                        etiqueta="Sociedades"
                                        valor={
                                            <Chips
                                                items={bloques.sap.empresas}
                                            />
                                        }
                                    />
                                    <Dato
                                        etiqueta="Modo"
                                        valor={bloques.sap.modo}
                                    />
                                </>
                            )}
                            {clave === 'ia' && bloques.ia && (
                                <Dato
                                    etiqueta="Herramientas"
                                    valor={
                                        <Chips
                                            items={bloques.ia.herramientas}
                                        />
                                    }
                                />
                            )}
                            {clave === 'equipo' && bloques.equipo && (
                                <Dato
                                    etiqueta="Equipos"
                                    valor={
                                        <Chips items={bloques.equipo.items} />
                                    }
                                />
                            )}
                            {b.detalle && (
                                <p className="rounded-lg bg-muted/40 px-3 py-2 text-xs whitespace-pre-line text-muted-foreground">
                                    {b.detalle}
                                </p>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

function Historial({ historial }: { historial: HistorialSolicitud[] }) {
    return (
        <ol className="relative space-y-3 border-l pl-4">
            {historial.map((h) => (
                <li key={h.id} className="relative">
                    <span className="absolute top-1.5 -left-[21px] size-2.5 rounded-full border-2 border-background bg-primary" />
                    <p className="text-sm">
                        <span className="font-medium">{h.usuario}</span>{' '}
                        <span className="text-muted-foreground">
                            {ACCIONES[h.accion] ?? h.accion}
                        </span>
                    </p>
                    {h.detalle && (
                        <p className="mt-0.5 text-xs whitespace-pre-line text-muted-foreground">
                            {h.detalle}
                        </p>
                    )}
                    <Fecha
                        iso={h.created_at}
                        className="text-[11px] text-muted-foreground"
                    />
                </li>
            ))}
        </ol>
    );
}

// =========================================================
//  Página
// =========================================================

export default function SolicitudesShow({
    solicitud,
    historial,
    puede,
    tecnicos,
    asignacionesDisponibles,
}: SolicitudesShowProps) {
    const confirmar = useConfirmStore((s) => s.confirm);
    const [rechazarOpen, setRechazarOpen] = useState(false);
    const [completarOpen, setCompletarOpen] = useState(false);
    // Una solicitud de equipos no se completa sin decir con qué equipos se atendió
    const faltanEquipos =
        solicitud.pide_equipos && solicitud.asignaciones.length === 0;
    const [tecnicoId, setTecnicoId] = useState<string>('');

    const cancelar = () =>
        confirmar({
            icon: 'warning',
            title: `Cancelar ${solicitud.codigo}`,
            message: 'La solicitud se retira y ya no se podrá aprobar.',
            onConfirm: () =>
                router.post(
                    solicitudes.cancelar(solicitud.id).url,
                    {},
                    { preserveScroll: true },
                ),
        });

    return (
        <>
            <Head title={`${solicitud.codigo} · ${solicitud.persona_nombre}`} />
            <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                {/* Encabezado + recorrido */}
                <Card className="gap-0 overflow-hidden py-0 shadow-xs">
                    <CardContent className="p-5">
                        <div className="flex flex-col gap-4 md:flex-row md:items-start">
                            <Button
                                variant="outline"
                                size="icon"
                                asChild
                                className="hidden shrink-0 md:inline-flex"
                            >
                                <Link
                                    href={solicitudes.index()}
                                    aria-label="Volver a solicitudes"
                                >
                                    <ArrowLeft className="h-4 w-4" />
                                </Link>
                            </Button>
                            <div className="min-w-0 flex-1 space-y-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs font-semibold">
                                        {solicitud.codigo}
                                    </span>
                                    <EstadoSolicitudBadge
                                        estado={solicitud.estado}
                                        etiqueta={solicitud.estado_etiqueta}
                                    />
                                    <span className="text-xs text-muted-foreground">
                                        {solicitud.para_quien_etiqueta}
                                    </span>
                                </div>
                                <h1 className="text-xl leading-tight font-bold tracking-tight md:text-2xl">
                                    {solicitud.persona_nombre}
                                </h1>
                                <p className="text-sm text-muted-foreground">
                                    Pedida por{' '}
                                    <span className="font-medium text-foreground">
                                        {solicitud.solicitante}
                                    </span>{' '}
                                    · <Fecha iso={solicitud.created_at} />
                                    {solicitud.area && <> · {solicitud.area}</>}
                                </p>
                            </div>
                            {puede.cancelar && (
                                <Button
                                    variant="outline"
                                    onClick={cancelar}
                                    className="shrink-0"
                                >
                                    <Ban className="mr-1.5 h-4 w-4" /> Cancelar
                                    solicitud
                                </Button>
                            )}
                        </div>
                    </CardContent>
                    <div className="border-t bg-muted/20 px-5 py-4">
                        <Recorrido solicitud={solicitud} />
                    </div>
                </Card>

                {/* Te toca aprobar */}
                {puede.aprobar && (
                    <div className="flex flex-col gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-amber-900 dark:bg-amber-950/30">
                        <div className="flex items-start gap-3">
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-600">
                                <ClipboardCheck className="size-5" />
                            </span>
                            <div>
                                <p className="font-semibold">
                                    Te toca aprobar esta solicitud
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {solicitud.estado === 'pend_jefe'
                                        ? 'Como jefe del área. Después la revisará el gerente.'
                                        : 'Como gerente del área. Al aprobarla pasa a TI.'}
                                </p>
                            </div>
                        </div>
                        <div className="flex shrink-0 gap-2">
                            <Button
                                variant="outline"
                                className="bg-background"
                                onClick={() => setRechazarOpen(true)}
                            >
                                <X className="mr-1.5 h-4 w-4" /> Rechazar
                            </Button>
                            <Form
                                {...solicitudes.aprobar.form(solicitud.id)}
                                options={{ preserveScroll: true }}
                            >
                                {({ processing }) => (
                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="bg-emerald-600 text-white hover:bg-emerald-700"
                                    >
                                        {processing ? (
                                            <Spinner />
                                        ) : (
                                            <Check className="mr-1.5 h-4 w-4" />
                                        )}
                                        Aprobar
                                    </Button>
                                )}
                            </Form>
                        </div>
                    </div>
                )}

                {solicitud.estado === 'rechazada' && (
                    <div className="rounded-xl border border-red-300 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/30">
                        <p className="font-semibold text-red-700 dark:text-red-400">
                            Rechazada por {solicitud.rechazada_por}
                        </p>
                        {solicitud.motivo_rechazo && (
                            <p className="mt-1 text-sm whitespace-pre-line">
                                {solicitud.motivo_rechazo}
                            </p>
                        )}
                    </div>
                )}

                <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_21rem]">
                    <div className="flex min-w-0 flex-col gap-5">
                        <section>
                            <h2 className="mb-3 text-sm font-semibold">
                                Lo que se pide
                            </h2>
                            <Pedido solicitud={solicitud} />
                        </section>

                        {solicitud.estado === 'completada' &&
                            solicitud.notas_atencion && (
                                <div className="rounded-xl border border-emerald-300 bg-card shadow-xs dark:border-emerald-900">
                                    <p className="flex items-center gap-2 border-b border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-400">
                                        <CircleCheckBig className="size-4" />{' '}
                                        Atención de TI
                                    </p>
                                    <p className="px-4 py-3 text-sm whitespace-pre-line">
                                        {solicitud.notas_atencion}
                                    </p>
                                </div>
                            )}

                        <Card className="gap-0 py-0 shadow-xs">
                            <CardHeader className="border-b bg-muted/30 px-4 py-2.5">
                                <CardTitle className="text-sm font-semibold">
                                    Historial
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="px-4 py-4">
                                <Historial historial={historial} />
                            </CardContent>
                        </Card>
                    </div>

                    <aside className="flex flex-col gap-4 lg:sticky lg:top-4">
                        {/* Atención de TI */}
                        {puede.atender && (
                            <Card className="gap-0 overflow-hidden py-0 shadow-xs">
                                <CardHeader className="border-b bg-muted/30 px-4 py-2.5">
                                    <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                                        <Hand className="size-4 text-primary" />{' '}
                                        Atención de TI
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3 px-4 py-3">
                                    <div className="grid gap-1.5">
                                        <Label className="text-xs">
                                            Responsable
                                        </Label>
                                        <div className="flex gap-2">
                                            <Select
                                                value={
                                                    tecnicoId ||
                                                    String(
                                                        tecnicos.find(
                                                            (t) =>
                                                                t.name ===
                                                                solicitud.tecnico,
                                                        )?.id ?? '',
                                                    )
                                                }
                                                onValueChange={setTecnicoId}
                                            >
                                                <SelectTrigger className="w-full">
                                                    <SelectValue placeholder="Elige un técnico" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {tecnicos.map((t) => (
                                                        <SelectItem
                                                            key={t.id}
                                                            value={String(t.id)}
                                                        >
                                                            {t.name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <Button
                                                variant="outline"
                                                disabled={!tecnicoId}
                                                onClick={() =>
                                                    router.post(
                                                        solicitudes.tomar(
                                                            solicitud.id,
                                                        ).url,
                                                        {
                                                            tecnico_id:
                                                                Number(
                                                                    tecnicoId,
                                                                ),
                                                        },
                                                        {
                                                            preserveScroll: true,
                                                        },
                                                    )
                                                }
                                            >
                                                Asignar
                                            </Button>
                                        </div>
                                    </div>
                                    {solicitud.estado === 'aprobada' && (
                                        <Button
                                            className="w-full"
                                            variant="secondary"
                                            onClick={() =>
                                                router.post(
                                                    solicitudes.tomar(
                                                        solicitud.id,
                                                    ).url,
                                                    {},
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            <Hand className="mr-1.5 h-4 w-4" />{' '}
                                            Tomarla yo
                                        </Button>
                                    )}
                                    {puede.completar && (
                                        <>
                                            <Button
                                                className="w-full"
                                                disabled={faltanEquipos}
                                                onClick={() =>
                                                    setCompletarOpen(true)
                                                }
                                            >
                                                <CircleCheckBig className="mr-1.5 h-4 w-4" />{' '}
                                                Marcar como completada
                                            </Button>
                                            {faltanEquipos && (
                                                <p className="text-center text-xs text-amber-600 dark:text-amber-400">
                                                    Antes registra con qué
                                                    equipos se atendió.
                                                </p>
                                            )}
                                        </>
                                    )}
                                </CardContent>
                            </Card>
                        )}

                        {/* Equipos con los que se atendió: siempre visible si la solicitud pide equipos */}
                        {(solicitud.pide_equipos ||
                            solicitud.asignaciones.length > 0 ||
                            (puede.atender &&
                                asignacionesDisponibles.length > 0)) && (
                            <Card className="gap-0 overflow-hidden py-0 shadow-xs">
                                <CardHeader className="border-b bg-muted/30 px-4 py-2.5">
                                    <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                                        <Link2 className="size-4 text-primary" />{' '}
                                        Equipos entregados
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-2 px-4 py-3">
                                    {solicitud.asignaciones.length === 0 && (
                                        <div className="rounded-lg border border-dashed border-amber-300 bg-amber-50 px-3 py-2.5 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-300">
                                            {puede.atender ? (
                                                <>
                                                    Aún no se registra qué
                                                    equipos se entregaron.
                                                    Asígnalos desde Inventario a
                                                    esta persona: quedan
                                                    vinculados a la solicitud
                                                    solos.
                                                    <Link
                                                        href={inventario.equipos.index(
                                                            {
                                                                query: {
                                                                    estado: 'DISPONIBLE',
                                                                },
                                                            },
                                                        )}
                                                        className="mt-1.5 flex items-center gap-1 font-medium text-primary hover:underline"
                                                    >
                                                        <Link2 className="size-3.5" />{' '}
                                                        Ver equipos disponibles
                                                    </Link>
                                                </>
                                            ) : (
                                                'TI todavía no registra los equipos entregados.'
                                            )}
                                        </div>
                                    )}
                                    {solicitud.asignaciones.map((a) => (
                                        <div
                                            key={a.id}
                                            className="flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm"
                                        >
                                            <span className="min-w-0">
                                                <span className="block font-mono">
                                                    {a.equipo}
                                                </span>
                                                {a.fecha && (
                                                    <span className="text-xs text-muted-foreground">
                                                        Entregado el {a.fecha}
                                                    </span>
                                                )}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                {a.acta_id && (
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="size-7"
                                                        asChild
                                                    >
                                                        <Link
                                                            href={inventario.actas.show(
                                                                a.acta_id,
                                                            )}
                                                            aria-label="Ver acta"
                                                        >
                                                            <FileText className="size-3.5" />
                                                        </Link>
                                                    </Button>
                                                )}
                                                {puede.atender && (
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="size-7"
                                                        onClick={() =>
                                                            router.delete(
                                                                solicitudes.asignaciones.desvincular(
                                                                    [
                                                                        solicitud.id,
                                                                        a.id,
                                                                    ],
                                                                ).url,
                                                                {
                                                                    preserveScroll: true,
                                                                },
                                                            )
                                                        }
                                                        aria-label="Desvincular"
                                                    >
                                                        <Unlink className="size-3.5" />
                                                    </Button>
                                                )}
                                            </span>
                                        </div>
                                    ))}
                                    {puede.atender &&
                                        asignacionesDisponibles.length > 0 && (
                                            <div className="space-y-1.5 pt-1">
                                                <p className="text-[11px] text-muted-foreground">
                                                    Asignaciones vigentes de la
                                                    persona:
                                                </p>
                                                {asignacionesDisponibles.map(
                                                    (a) => (
                                                        <button
                                                            key={a.id}
                                                            type="button"
                                                            onClick={() =>
                                                                router.post(
                                                                    solicitudes.asignaciones.vincular(
                                                                        [
                                                                            solicitud.id,
                                                                            a.id,
                                                                        ],
                                                                    ).url,
                                                                    {},
                                                                    {
                                                                        preserveScroll: true,
                                                                    },
                                                                )
                                                            }
                                                            className="flex w-full items-center justify-between rounded-lg border border-dashed px-3 py-2 text-left text-sm transition hover:border-primary/50 hover:bg-muted/40"
                                                        >
                                                            <span className="font-mono">
                                                                {a.equipo}
                                                            </span>
                                                            <span className="inline-flex items-center gap-1 text-xs text-primary">
                                                                <Link2 className="size-3.5" />{' '}
                                                                Vincular
                                                            </span>
                                                        </button>
                                                    ),
                                                )}
                                            </div>
                                        )}
                                </CardContent>
                            </Card>
                        )}

                        <Card className="gap-0 overflow-hidden py-0 shadow-xs">
                            <CardHeader className="border-b bg-muted/30 px-4 py-2.5">
                                <CardTitle className="text-sm font-semibold">
                                    Datos de la persona
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="px-4 py-3">
                                <dl className="grid gap-3">
                                    <Dato
                                        etiqueta="Documento"
                                        valor={solicitud.documento}
                                    />
                                    <Dato
                                        etiqueta="Cargo"
                                        valor={solicitud.cargo}
                                    />
                                    <Dato
                                        etiqueta="Empresa"
                                        valor={solicitud.empresa}
                                    />
                                    <Dato
                                        etiqueta="Área"
                                        valor={solicitud.area}
                                    />
                                    <Dato
                                        etiqueta="Sede"
                                        valor={solicitud.sede}
                                    />
                                    <Dato
                                        etiqueta="Fecha de ingreso"
                                        valor={solicitud.fecha_ingreso}
                                    />
                                    <Dato
                                        etiqueta="Supervisor"
                                        valor={solicitud.supervisor}
                                    />
                                    <Dato
                                        etiqueta="Contacto"
                                        valor={solicitud.contacto}
                                    />
                                    <Dato
                                        etiqueta="Avisar por"
                                        valor={solicitud.canal}
                                    />
                                </dl>
                                <div className="mt-4 flex items-center gap-3 border-t pt-3">
                                    <AvatarPersona
                                        nombre={solicitud.solicitante}
                                    />
                                    <div className="min-w-0">
                                        <p className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                                            Pidió
                                        </p>
                                        <p className="truncate text-sm font-medium">
                                            {solicitud.solicitante}
                                        </p>
                                        {solicitud.solicitante_correo && (
                                            <p className="truncate text-xs text-muted-foreground">
                                                {solicitud.solicitante_correo}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </aside>
                </div>
            </div>

            {/* Rechazar */}
            <Dialog open={rechazarOpen} onOpenChange={setRechazarOpen}>
                <DialogContent>
                    <Form
                        {...solicitudes.rechazar.form(solicitud.id)}
                        options={{ preserveScroll: true }}
                        onSuccess={() => setRechazarOpen(false)}
                    >
                        {({ errors, processing }) => (
                            <>
                                <DialogHeader>
                                    <DialogTitle>
                                        Rechazar {solicitud.codigo}
                                    </DialogTitle>
                                    <DialogDescription>
                                        Quien la pidió verá el motivo: dile qué
                                        corregir o por qué no procede.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="my-4 grid gap-1.5">
                                    <Label htmlFor="motivo">Motivo</Label>
                                    <Textarea
                                        id="motivo"
                                        name="motivo"
                                        rows={4}
                                        maxLength={1000}
                                        autoFocus
                                    />
                                    <InputError message={errors.motivo} />
                                </div>
                                <DialogFooter>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setRechazarOpen(false)}
                                    >
                                        Volver
                                    </Button>
                                    <Button
                                        type="submit"
                                        variant="destructive"
                                        disabled={processing}
                                    >
                                        {processing && <Spinner />}
                                        Rechazar solicitud
                                    </Button>
                                </DialogFooter>
                            </>
                        )}
                    </Form>
                </DialogContent>
            </Dialog>

            {/* Completar */}
            <Dialog open={completarOpen} onOpenChange={setCompletarOpen}>
                <DialogContent>
                    <Form
                        {...solicitudes.completar.form(solicitud.id)}
                        options={{ preserveScroll: true }}
                        onSuccess={() => setCompletarOpen(false)}
                    >
                        {({ errors, processing }) => (
                            <>
                                <DialogHeader>
                                    <DialogTitle>
                                        Completar {solicitud.codigo}
                                    </DialogTitle>
                                    <DialogDescription>
                                        Cuenta qué se entregó: cuentas creadas,
                                        accesos dados, equipos. Lo verá quien la
                                        pidió.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="my-4 grid gap-1.5">
                                    <Label htmlFor="notas">
                                        Notas de la atención
                                    </Label>
                                    <Textarea
                                        id="notas"
                                        name="notas"
                                        rows={5}
                                        maxLength={5000}
                                        autoFocus
                                    />
                                    <InputError message={errors.notas} />
                                </div>
                                <DialogFooter>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setCompletarOpen(false)}
                                    >
                                        Volver
                                    </Button>
                                    <Button type="submit" disabled={processing}>
                                        {processing && <Spinner />}
                                        Completar
                                    </Button>
                                </DialogFooter>
                            </>
                        )}
                    </Form>
                </DialogContent>
            </Dialog>
        </>
    );
}

SolicitudesShow.layout = (props: SolicitudesShowProps) => ({
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Solicitudes', href: solicitudes.index() },
        { title: props.solicitud?.codigo ?? 'Detalle', href: '#' },
    ],
});
