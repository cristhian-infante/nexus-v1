// resources/js/pages/soporte/tickets/Show.tsx
import { Form, Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import {
    ArrowLeft,
    CircleCheckBig,
    CircleDot,
    FileText,
    Hand,
    Lock,
    type LucideIcon,
    MessageSquare,
    PencilLine,
    RotateCcw,
    Send,
    Signal,
    Sparkles,
    UserPlus,
} from 'lucide-react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import tickets from '@/routes/soporte/tickets';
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
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { usePermissions } from '@/hooks/use-permissions';
import { cn } from '@/lib/utils';
import type { Adjunto, Comentario, Historial, TicketsShowProps } from './types';
import { AdjuntosInput } from './components/AdjuntosInput';
import {
    AvatarPersona,
    EstadoBadge,
    Fecha,
    fechaHora,
    IconoCategoria,
    PrioridadBadge,
    ProgresoTicket,
    tamanoLegible,
} from './components/badges';
import { SelectCampo } from './components/SelectCampo';

// =========================================================
//  Piezas
// =========================================================

function ListaAdjuntos({
    ticketId,
    adjuntos,
}: {
    ticketId: number;
    adjuntos: Adjunto[];
}) {
    if (adjuntos.length === 0) return null;

    const imagenes = adjuntos.filter((a) => a.es_imagen);
    const archivos = adjuntos.filter((a) => !a.es_imagen);
    const url = (a: Adjunto) =>
        tickets.adjuntos.show({ ticket: ticketId, adjunto: a.id }).url;

    return (
        <div className="mt-3 space-y-2">
            {imagenes.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {imagenes.map((a) => (
                        <a
                            key={a.id}
                            href={url(a)}
                            target="_blank"
                            rel="noreferrer"
                            title={a.nombre}
                            className="block overflow-hidden rounded-lg border bg-muted transition hover:ring-2 hover:ring-primary/30"
                        >
                            <img
                                src={url(a)}
                                alt={a.nombre}
                                className="h-28 w-40 object-cover"
                                loading="lazy"
                            />
                        </a>
                    ))}
                </div>
            )}
            {archivos.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {archivos.map((a) => (
                        <a
                            key={a.id}
                            href={url(a)}
                            target="_blank"
                            rel="noreferrer"
                            className="flex max-w-[18rem] items-center gap-2.5 rounded-lg border bg-background px-3 py-2 text-sm transition hover:border-primary/40 hover:bg-muted/40"
                        >
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                                <FileText className="size-4" />
                            </span>
                            <span className="min-w-0">
                                <span className="block truncate font-medium">
                                    {a.nombre}
                                </span>
                                <span className="block text-xs text-muted-foreground">
                                    {tamanoLegible(a.tamano)}
                                </span>
                            </span>
                        </a>
                    ))}
                </div>
            )}
        </div>
    );
}

/** Mensaje del hilo: el reporte original o un comentario. */
function Mensaje({
    autor,
    subtitulo,
    fecha,
    cuerpo,
    adjuntos,
    ticketId,
    interno,
    deTi,
}: {
    autor: string | null;
    subtitulo: string;
    fecha: string;
    cuerpo: string | null;
    adjuntos: Adjunto[];
    ticketId: number;
    interno?: boolean;
    deTi?: boolean;
}) {
    return (
        <li className="relative flex gap-3">
            <AvatarPersona
                nombre={autor}
                tono={interno ? 'interno' : deTi ? 'ti' : 'neutro'}
                className="relative z-10 size-9 ring-4 ring-background"
            />
            <div
                className={cn(
                    'min-w-0 flex-1 overflow-hidden rounded-xl border bg-card shadow-xs',
                    interno && 'border-amber-300 dark:border-amber-900',
                )}
            >
                <div
                    className={cn(
                        'flex flex-wrap items-center gap-x-2 gap-y-0.5 border-b px-4 py-2 text-xs',
                        interno
                            ? 'bg-amber-50 dark:bg-amber-950/30'
                            : 'bg-muted/30',
                    )}
                >
                    <span className="text-sm font-semibold">{autor}</span>
                    {deTi && !interno && (
                        <span className="rounded bg-primary/10 px-1.5 py-px text-[10px] font-semibold tracking-wide text-primary uppercase">
                            TI
                        </span>
                    )}
                    <span className="text-muted-foreground">{subtitulo}</span>
                    <Fecha iso={fecha} className="text-muted-foreground" />
                    {interno && (
                        <span className="ml-auto inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-400">
                            <Lock className="size-3" /> Nota interna · solo TI
                        </span>
                    )}
                </div>
                <div className="px-4 py-3">
                    {cuerpo && (
                        <p className="text-sm leading-relaxed whitespace-pre-line">
                            {cuerpo}
                        </p>
                    )}
                    <ListaAdjuntos ticketId={ticketId} adjuntos={adjuntos} />
                </div>
            </div>
        </li>
    );
}

const EVENTOS: Record<string, { icono: LucideIcon; clase: string }> = {
    estado: { icono: CircleDot, clase: 'text-indigo-600 bg-indigo-500/10' },
    prioridad: { icono: Signal, clase: 'text-orange-600 bg-orange-500/10' },
    asignado: { icono: UserPlus, clase: 'text-sky-600 bg-sky-500/10' },
    solucion: {
        icono: CircleCheckBig,
        clase: 'text-emerald-600 bg-emerald-500/10',
    },
};

function describirCambio(h: Historial): React.ReactNode {
    const fuerte = (texto: string | null) => (
        <span className="font-medium text-foreground">{texto}</span>
    );
    switch (h.campo) {
        case 'estado':
            return <>cambió el estado a {fuerte(h.valor_nuevo)}</>;
        case 'prioridad':
            return (
                <>
                    cambió la prioridad de {fuerte(h.valor_anterior)} a{' '}
                    {fuerte(h.valor_nuevo)}
                </>
            );
        case 'asignado':
            return h.valor_nuevo ? (
                <>asignó el ticket a {fuerte(h.valor_nuevo)}</>
            ) : (
                <>quitó la asignación</>
            );
        case 'solucion':
            return h.valor_nuevo === 'Registrada'
                ? 'registró la solución'
                : 'actualizó la solución';
        default:
            return `cambió ${h.campo}`;
    }
}

function Evento({ evento }: { evento: Historial }) {
    const { icono: Icono, clase } = EVENTOS[evento.campo] ?? EVENTOS.estado;

    return (
        <li className="relative flex items-center gap-3 py-0.5 pl-1.5">
            <span
                className={cn(
                    'relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full ring-4 ring-background',
                    clase,
                )}
            >
                <Icono className="size-3.5" />
            </span>
            <p className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">
                    {evento.usuario}
                </span>{' '}
                {describirCambio(evento)} · <Fecha iso={evento.created_at} />
            </p>
        </li>
    );
}

function Fila({
    etiqueta,
    children,
}: {
    etiqueta: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex items-start gap-3 border-b py-2 last:border-0">
            <dt className="w-24 shrink-0 pt-px text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                {etiqueta}
            </dt>
            <dd className="min-w-0 flex-1 text-xs font-medium break-words">
                {children}
            </dd>
        </div>
    );
}

function Panel({
    titulo,
    icono: Icono,
    children,
    className,
}: {
    titulo: string;
    icono?: LucideIcon;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <Card className={cn('gap-0 overflow-hidden py-0 shadow-xs', className)}>
            <CardHeader className="border-b bg-muted/30 px-4 py-2.5">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                    {Icono && <Icono className="size-4 text-primary" />}
                    {titulo}
                </CardTitle>
            </CardHeader>
            <CardContent className="px-4 py-3">{children}</CardContent>
        </Card>
    );
}

function Persona({
    rol,
    nombre,
    detalle,
    tono,
}: {
    rol: string;
    nombre: string | null;
    detalle?: string | null;
    tono?: 'ti' | 'neutro';
}) {
    return (
        <div className="flex items-center gap-3">
            {nombre ? (
                <AvatarPersona nombre={nombre} tono={tono} className="size-9" />
            ) : (
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-dashed text-muted-foreground">
                    <UserPlus className="size-4" />
                </span>
            )}
            <div className="min-w-0">
                <p className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                    {rol}
                </p>
                <p
                    className={cn(
                        'truncate text-sm font-medium',
                        !nombre && 'text-muted-foreground',
                    )}
                >
                    {nombre ?? 'Sin asignar'}
                </p>
                {detalle && (
                    <p className="truncate text-xs text-muted-foreground">
                        {detalle}
                    </p>
                )}
            </div>
        </div>
    );
}

// =========================================================
//  Página
// =========================================================

type ItemHilo =
    | { tipo: 'comentario'; fecha: string; comentario: Comentario }
    | { tipo: 'evento'; fecha: string; evento: Historial };

export default function TicketsShow({
    ticket,
    comentarios,
    historial,
    puede,
    tecnicos,
    estados,
    prioridades,
    limitesAdjuntos,
}: TicketsShowProps) {
    const { can } = usePermissions();
    const [reabrirOpen, setReabrirOpen] = useState(false);
    const [estadoElegido, setEstadoElegido] = useState<string>(ticket.estado);
    // Se remonta el formulario de respuesta tras enviarlo para vaciar texto y adjuntos
    const [claveComentario, setClaveComentario] = useState(0);

    // El técnico llega hasta "Resuelto"; cerrar es de quien reportó (o de quien reparte)
    const opcionesEstado = estados.filter(
        (e) =>
            e.value !== 'cerrado' ||
            puede.cerrar ||
            ticket.estado === 'cerrado',
    );
    const pideSolucion =
        estadoElegido === 'resuelto' ||
        estadoElegido === 'cerrado' ||
        !!ticket.solucion;

    // Hilo único: comentarios y cambios, en orden. El "creado" ya lo cuenta el mensaje original.
    const hilo: ItemHilo[] = [
        ...comentarios.map((c) => ({
            tipo: 'comentario' as const,
            fecha: c.created_at,
            comentario: c,
        })),
        ...historial
            .filter((h) => h.campo !== 'creado')
            .map((h) => ({
                tipo: 'evento' as const,
                fecha: h.created_at,
                evento: h,
            })),
    ].sort((a, b) => a.fecha.localeCompare(b.fecha));

    return (
        <>
            <Head title={`${ticket.codigo} · ${ticket.titulo}`} />
            <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                {/* Encabezado */}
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
                                    href={tickets.index()}
                                    aria-label="Volver a tickets"
                                >
                                    <ArrowLeft className="h-4 w-4" />
                                </Link>
                            </Button>
                            <div className="min-w-0 flex-1 space-y-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs font-semibold">
                                        {ticket.codigo}
                                    </span>
                                    <EstadoBadge
                                        estado={ticket.estado}
                                        etiqueta={ticket.estado_etiqueta}
                                    />
                                    <PrioridadBadge
                                        prioridad={ticket.prioridad}
                                        etiqueta={ticket.prioridad_etiqueta}
                                    />
                                    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                                        <IconoCategoria
                                            icono={ticket.categoria_icono}
                                            className="size-3.5"
                                        />
                                        {ticket.grupo_etiqueta} ·{' '}
                                        {ticket.categoria}
                                    </span>
                                </div>
                                <h1 className="text-xl leading-tight font-bold tracking-tight break-words md:text-2xl">
                                    {ticket.titulo}
                                </h1>
                                <p className="text-sm text-muted-foreground">
                                    Reportado por{' '}
                                    <span className="font-medium text-foreground">
                                        {ticket.creador}
                                    </span>{' '}
                                    · <Fecha iso={ticket.created_at} />
                                    {ticket.sede && <> · {ticket.sede}</>}
                                </p>
                            </div>
                            {puede.tomar && (
                                <Form
                                    {...tickets.tomar.form(ticket.id)}
                                    options={{ preserveScroll: true }}
                                    className="shrink-0"
                                >
                                    {({ processing }) => (
                                        <Button
                                            type="submit"
                                            disabled={processing}
                                            className="w-full shadow-sm md:w-auto"
                                        >
                                            {processing ? (
                                                <Spinner />
                                            ) : (
                                                <Hand className="mr-1.5 h-4 w-4" />
                                            )}
                                            Tomar ticket
                                        </Button>
                                    )}
                                </Form>
                            )}
                        </div>
                    </CardContent>
                    <div className="border-t bg-muted/20 px-5 py-4">
                        <ProgresoTicket estado={ticket.estado} />
                    </div>
                </Card>

                {/* ¿Se solucionó? — solo a quien reportó */}
                {(puede.confirmar || puede.reabrir) && (
                    <div className="flex flex-col gap-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-emerald-900 dark:bg-emerald-950/30">
                        <div className="flex items-start gap-3">
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
                                <Sparkles className="size-5" />
                            </span>
                            <div>
                                <p className="font-semibold">
                                    {puede.confirmar
                                        ? '¿Se solucionó tu problema?'
                                        : 'Este ticket está cerrado'}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {puede.confirmar
                                        ? 'TI lo marcó como resuelto. Confírmalo para cerrarlo, o cuéntanos qué sigue fallando.'
                                        : 'Si el problema volvió, reábrelo y seguimos en este mismo hilo.'}
                                </p>
                            </div>
                        </div>
                        <div className="flex shrink-0 gap-2">
                            {puede.reabrir && (
                                <Button
                                    variant="outline"
                                    className="bg-background"
                                    onClick={() => setReabrirOpen(true)}
                                >
                                    <RotateCcw className="mr-1.5 h-4 w-4" />
                                    {puede.confirmar
                                        ? 'No, sigue fallando'
                                        : 'Reabrir'}
                                </Button>
                            )}
                            {puede.confirmar && (
                                <Form
                                    {...tickets.confirmar.form(ticket.id)}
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
                                                <CircleCheckBig className="mr-1.5 h-4 w-4" />
                                            )}
                                            Sí, quedó solucionado
                                        </Button>
                                    )}
                                </Form>
                            )}
                        </div>
                    </div>
                )}

                <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_21rem]">
                    {/* Columna principal */}
                    <div className="flex min-w-0 flex-col gap-5">
                        {ticket.solucion && (
                            <div className="rounded-xl border border-emerald-300 bg-card shadow-xs dark:border-emerald-900">
                                <div className="flex items-center gap-2 border-b border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-400">
                                    <CircleCheckBig className="size-4" />
                                    Solución aplicada
                                    {ticket.asignado && (
                                        <span className="font-normal text-muted-foreground">
                                            · por {ticket.asignado}
                                        </span>
                                    )}
                                </div>
                                <p className="px-4 py-3 text-sm leading-relaxed whitespace-pre-line">
                                    {ticket.solucion}
                                </p>
                            </div>
                        )}

                        <section>
                            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                                <MessageSquare className="size-4 text-primary" />
                                Actividad
                            </h2>

                            {/* La línea vertical une avatares y eventos */}
                            <ol className="relative space-y-4 before:absolute before:top-2 before:bottom-2 before:left-[17px] before:w-px before:bg-border">
                                <Mensaje
                                    autor={ticket.creador}
                                    subtitulo="reportó el problema"
                                    fecha={ticket.created_at}
                                    cuerpo={ticket.descripcion}
                                    adjuntos={ticket.adjuntos}
                                    ticketId={ticket.id}
                                />
                                {hilo.map((item) =>
                                    item.tipo === 'comentario' ? (
                                        <Mensaje
                                            key={`c-${item.comentario.id}`}
                                            autor={item.comentario.autor}
                                            subtitulo="comentó"
                                            fecha={item.comentario.created_at}
                                            cuerpo={item.comentario.cuerpo}
                                            adjuntos={item.comentario.adjuntos}
                                            ticketId={ticket.id}
                                            interno={item.comentario.es_interno}
                                            deTi={
                                                !item.comentario
                                                    .es_de_quien_reporto
                                            }
                                        />
                                    ) : (
                                        <Evento
                                            key={`e-${item.evento.id}`}
                                            evento={item.evento}
                                        />
                                    ),
                                )}
                            </ol>
                        </section>

                        {puede.comentar ? (
                            <Form
                                key={claveComentario}
                                {...tickets.comentar.form(ticket.id)}
                                options={{ preserveScroll: true }}
                                onSuccess={() =>
                                    setClaveComentario((k) => k + 1)
                                }
                            >
                                {({ errors, processing }) => (
                                    <Respuesta
                                        errores={errors}
                                        procesando={processing}
                                        notaInterna={puede.notaInterna}
                                        limites={limitesAdjuntos}
                                    />
                                )}
                            </Form>
                        ) : (
                            ticket.estado !== 'cerrado' &&
                            !puede.confirmar && (
                                <p className="rounded-xl border border-dashed p-4 text-center text-sm text-muted-foreground">
                                    Solo quien reportó y quien atiende el ticket
                                    pueden responder.
                                </p>
                            )
                        )}
                    </div>

                    {/* Panel lateral */}
                    <aside className="flex flex-col gap-4 lg:sticky lg:top-4">
                        {puede.gestionar && (
                            <Panel titulo="Gestión" icono={PencilLine}>
                                <Form
                                    {...tickets.update.form(ticket.id)}
                                    options={{ preserveScroll: true }}
                                    className="space-y-3 py-1"
                                >
                                    {({ errors, processing }) => (
                                        <>
                                            <div className="grid gap-1.5">
                                                <Label
                                                    htmlFor="estado"
                                                    className="text-xs"
                                                >
                                                    Estado
                                                </Label>
                                                <SelectCampo
                                                    name="estado"
                                                    placeholder="Estado"
                                                    valorInicial={ticket.estado}
                                                    opciones={opcionesEstado}
                                                    onChange={setEstadoElegido}
                                                />
                                                <InputError
                                                    message={errors.estado}
                                                />
                                            </div>
                                            <div className="grid gap-1.5">
                                                <Label
                                                    htmlFor="prioridad"
                                                    className="text-xs"
                                                >
                                                    Prioridad
                                                </Label>
                                                <SelectCampo
                                                    name="prioridad"
                                                    placeholder="Prioridad"
                                                    valorInicial={
                                                        ticket.prioridad
                                                    }
                                                    opciones={prioridades}
                                                />
                                            </div>
                                            {puede.asignar && (
                                                <div className="grid gap-1.5">
                                                    <Label
                                                        htmlFor="asignado_id"
                                                        className="text-xs"
                                                    >
                                                        Responsable
                                                    </Label>
                                                    <SelectCampo
                                                        name="asignado_id"
                                                        placeholder="Sin asignar"
                                                        vacio="Sin asignar"
                                                        valorInicial={
                                                            ticket.asignado_id
                                                                ? String(
                                                                      ticket.asignado_id,
                                                                  )
                                                                : null
                                                        }
                                                        opciones={tecnicos.map(
                                                            (t) => ({
                                                                value: String(
                                                                    t.id,
                                                                ),
                                                                label: t.name,
                                                            }),
                                                        )}
                                                    />
                                                    <InputError
                                                        message={
                                                            errors.asignado_id
                                                        }
                                                    />
                                                </div>
                                            )}
                                            {pideSolucion && (
                                                <div className="grid gap-1.5">
                                                    <Label
                                                        htmlFor="solucion"
                                                        className="text-xs"
                                                    >
                                                        Solución aplicada
                                                    </Label>
                                                    <Textarea
                                                        id="solucion"
                                                        name="solucion"
                                                        rows={4}
                                                        defaultValue={
                                                            ticket.solucion ??
                                                            ''
                                                        }
                                                        placeholder="Qué se hizo para resolverlo. Lo verá quien reportó."
                                                        className="text-sm"
                                                    />
                                                    <InputError
                                                        message={
                                                            errors.solucion
                                                        }
                                                    />
                                                </div>
                                            )}
                                            <Button
                                                type="submit"
                                                className="w-full"
                                                disabled={processing}
                                            >
                                                {processing && <Spinner />}
                                                Guardar cambios
                                            </Button>
                                        </>
                                    )}
                                </Form>
                            </Panel>
                        )}

                        <Panel titulo="Personas">
                            <div className="space-y-3 py-1">
                                <Persona
                                    rol="Solicitante"
                                    nombre={ticket.creador}
                                    detalle={ticket.creador_correo}
                                />
                                <Persona
                                    rol="Responsable"
                                    nombre={ticket.asignado}
                                    tono="ti"
                                />
                            </div>
                        </Panel>

                        <Panel titulo="Detalles">
                            <dl>
                                <Fila etiqueta="Código">
                                    <span className="font-mono">
                                        {ticket.codigo}
                                    </span>
                                </Fila>
                                <Fila etiqueta="Tipo">
                                    {ticket.grupo_etiqueta}
                                </Fila>
                                <Fila etiqueta="Categoría">
                                    {ticket.categoria}
                                </Fila>
                                {ticket.modulo_siga && (
                                    <Fila etiqueta="Módulo SIGA">
                                        {ticket.modulo_siga}
                                    </Fila>
                                )}
                                {ticket.actualizacion_siga && (
                                    <Fila etiqueta="Pedido">
                                        {ticket.actualizacion_siga}
                                    </Fila>
                                )}
                                {ticket.aplicacion && (
                                    <Fila etiqueta="Aplicación">
                                        {ticket.aplicacion}
                                    </Fila>
                                )}
                                {ticket.sede && (
                                    <Fila etiqueta="Sede">{ticket.sede}</Fila>
                                )}
                                {ticket.equipo && (
                                    <Fila etiqueta="Equipo">
                                        {can('inventario.equipos.ver') ? (
                                            <Link
                                                href={inventario.equipos.show(
                                                    ticket.equipo.etiqueta,
                                                )}
                                                className="font-mono text-primary hover:underline"
                                            >
                                                {ticket.equipo.etiqueta}
                                            </Link>
                                        ) : (
                                            <span className="font-mono">
                                                {ticket.equipo.etiqueta}
                                            </span>
                                        )}
                                        <span className="block font-normal text-muted-foreground">
                                            {[
                                                ticket.equipo.tipo,
                                                ticket.equipo.modelo,
                                            ]
                                                .filter(Boolean)
                                                .join(' · ')}
                                        </span>
                                    </Fila>
                                )}
                                <Fila etiqueta="Creado">
                                    {fechaHora(ticket.created_at)}
                                </Fila>
                                {ticket.resuelto_at && (
                                    <Fila etiqueta="Resuelto">
                                        {fechaHora(ticket.resuelto_at)}
                                    </Fila>
                                )}
                                {ticket.cerrado_at && (
                                    <Fila etiqueta="Cerrado">
                                        {fechaHora(ticket.cerrado_at)}
                                    </Fila>
                                )}
                            </dl>
                        </Panel>
                    </aside>
                </div>
            </div>

            <Dialog open={reabrirOpen} onOpenChange={setReabrirOpen}>
                <DialogContent>
                    <Form
                        {...tickets.reabrir.form(ticket.id)}
                        options={{ preserveScroll: true }}
                        onSuccess={() => setReabrirOpen(false)}
                    >
                        {({ errors, processing }) => (
                            <>
                                <DialogHeader>
                                    <DialogTitle>
                                        Reabrir {ticket.codigo}
                                    </DialogTitle>
                                    <DialogDescription>
                                        Cuéntanos qué sigue fallando para que el
                                        técnico sepa qué revisar.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="my-4 grid gap-1.5">
                                    <Label htmlFor="motivo">
                                        ¿Qué sigue fallando?
                                    </Label>
                                    <Textarea
                                        id="motivo"
                                        name="motivo"
                                        rows={4}
                                        maxLength={2000}
                                        autoFocus
                                    />
                                    <InputError message={errors.motivo} />
                                </div>
                                <DialogFooter>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setReabrirOpen(false)}
                                    >
                                        Cancelar
                                    </Button>
                                    <Button type="submit" disabled={processing}>
                                        {processing && <Spinner />}
                                        Reabrir ticket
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

/** Caja de respuesta, con pestaña de nota interna para quien atiende. */
function Respuesta({
    errores,
    procesando,
    notaInterna,
    limites,
}: {
    errores: Record<string, string | undefined>;
    procesando: boolean;
    notaInterna: boolean;
    limites: TicketsShowProps['limitesAdjuntos'];
}) {
    const [esInterno, setEsInterno] = useState(false);

    const pestana = (interno: boolean, etiqueta: string, Icono: LucideIcon) => (
        <button
            type="button"
            onClick={() => setEsInterno(interno)}
            className={cn(
                '-mb-px inline-flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-sm font-medium transition',
                esInterno === interno
                    ? interno
                        ? 'border-amber-500 text-amber-700 dark:text-amber-400'
                        : 'border-primary text-foreground'
                    : 'border-transparent text-muted-foreground hover:text-foreground',
            )}
        >
            <Icono className="size-3.5" />
            {etiqueta}
        </button>
    );

    return (
        <div
            className={cn(
                'overflow-hidden rounded-xl border bg-card shadow-xs transition',
                esInterno
                    ? 'border-amber-300 dark:border-amber-900'
                    : 'focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10',
            )}
        >
            <input
                type="hidden"
                name="es_interno"
                value={esInterno ? '1' : '0'}
            />
            <div
                className={cn(
                    'flex border-b px-2',
                    esInterno
                        ? 'bg-amber-50 dark:bg-amber-950/30'
                        : 'bg-muted/30',
                )}
            >
                {pestana(false, 'Responder', MessageSquare)}
                {notaInterna && pestana(true, 'Nota interna', Lock)}
            </div>
            <Textarea
                name="cuerpo"
                rows={4}
                maxLength={10000}
                placeholder={
                    esInterno
                        ? 'Solo lo verá el equipo de TI, nunca quien reportó.'
                        : 'Escribe tu respuesta…'
                }
                className="resize-y rounded-none border-0 px-4 py-3 shadow-none focus-visible:ring-0"
            />
            <div className="space-y-2 border-t bg-muted/20 px-3 py-2">
                <InputError message={errores.cuerpo} />
                <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                        <AdjuntosInput
                            limites={limites}
                            errores={errores}
                            compacto
                        />
                    </div>
                    <Button
                        type="submit"
                        size="sm"
                        disabled={procesando}
                        className={cn(
                            esInterno &&
                                'bg-amber-600 text-white hover:bg-amber-700',
                        )}
                    >
                        {procesando ? (
                            <Spinner />
                        ) : (
                            <Send className="mr-1.5 h-3.5 w-3.5" />
                        )}
                        {esInterno ? 'Guardar nota' : 'Enviar'}
                    </Button>
                </div>
            </div>
        </div>
    );
}

TicketsShow.layout = (props: TicketsShowProps) => ({
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Tickets', href: tickets.index() },
        { title: props.ticket?.codigo ?? 'Detalle', href: '#' },
    ],
});
