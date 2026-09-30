// resources/js/pages/soporte/tickets/components/Conversacion.tsx
import { Form } from '@inertiajs/react';
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
    ArrowDown,
    BellRing,
    CircleCheckBig,
    CircleDot,
    Eye,
    EyeOff,
    Lock,
    type LucideIcon,
    MessageSquare,
    Monitor,
    Send,
    Signal,
    UserPlus,
} from 'lucide-react';
import tickets from '@/routes/soporte/tickets';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type {
    Comentario,
    EstadoTicket,
    Historial,
    LimitesAdjuntos,
} from '../types';
import { AdjuntosInput } from './AdjuntosInput';
import { AvatarPersona, fechaHora } from './badges';
import { ListaAdjuntos } from './ListaAdjuntos';

type Props = {
    ticketId: number;
    estado: EstadoTicket;
    comentarios: Comentario[];
    historial: Historial[];
    puedeComentar: boolean;
    puedeNotaInterna: boolean;
    esperaConfirmacion: boolean;
    limites: LimitesAdjuntos;
};

type Item =
    | { tipo: 'mensaje'; fecha: string; mensaje: Comentario }
    | { tipo: 'evento'; fecha: string; evento: Historial };

/** Mensajes seguidos de la misma persona dentro de este margen se agrupan (sin repetir nombre). */
const MARGEN_GRUPO_MS = 5 * 60 * 1000;

/** Distancia al fondo (px) dentro de la cual se considera que el usuario "está abajo". */
const UMBRAL_FONDO = 80;

// =========================================================
//  Fechas (zona fija para que SSR y navegador coincidan)
// =========================================================

const claveDia = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima' });
const diaLargo = new Intl.DateTimeFormat('es-PE', {
    timeZone: 'America/Lima',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
});
const hora = new Intl.DateTimeFormat('es-PE', {
    timeZone: 'America/Lima',
    hour: '2-digit',
    minute: '2-digit',
});

function etiquetaDia(iso: string): string {
    const dia = claveDia.format(new Date(iso));
    const hoy = claveDia.format(new Date());
    const ayer = claveDia.format(new Date(Date.now() - 86_400_000));
    if (dia === hoy) return 'Hoy';
    if (dia === ayer) return 'Ayer';
    const texto = diaLargo.format(new Date(iso));
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// =========================================================
//  Piezas
// =========================================================

const EVENTOS: Record<string, LucideIcon> = {
    estado: CircleDot,
    prioridad: Signal,
    asignado: UserPlus,
    solucion: CircleCheckBig,
    equipo: Monitor,
    recordatorio: BellRing,
};

function textoEvento(h: Historial): string {
    switch (h.campo) {
        case 'estado':
            return `cambió el estado a ${h.valor_nuevo}`;
        case 'prioridad':
            return `cambió la prioridad a ${h.valor_nuevo}`;
        case 'asignado':
            return h.valor_nuevo
                ? `asignó el ticket a ${h.valor_nuevo}`
                : 'quitó la asignación';
        case 'recordatorio':
            return 'pidió confirmar la solución';
        case 'equipo':
            return h.valor_nuevo
                ? `vinculó el equipo ${h.valor_nuevo}`
                : 'desvinculó el equipo';
        case 'solucion':
            return h.valor_nuevo === 'Registrada'
                ? 'registró la solución'
                : 'actualizó la solución';
        default:
            return `cambió ${h.campo}`;
    }
}

function Evento({ evento }: { evento: Historial }) {
    const Icono = EVENTOS[evento.campo] ?? CircleDot;
    return (
        <div className="flex justify-center py-1">
            <span
                className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-muted/70 px-3 py-1 text-[11px] text-muted-foreground"
                title={fechaHora(evento.created_at)}
            >
                <Icono className="size-3 shrink-0" />
                <span className="truncate">
                    <span className="font-medium text-foreground/80">
                        {evento.usuario}
                    </span>{' '}
                    {textoEvento(evento)}
                </span>
                <span className="shrink-0 opacity-70" suppressHydrationWarning>
                    · {hora.format(new Date(evento.created_at))}
                </span>
            </span>
        </div>
    );
}

function Burbuja({
    mensaje,
    ticketId,
    continua,
    alCargarImagen,
}: {
    mensaje: Comentario;
    ticketId: number;
    continua: boolean;
    alCargarImagen: () => void;
}) {
    const mio = mensaje.es_mio;
    const interno = mensaje.es_interno;
    const deTi = !mensaje.es_de_quien_reporto;

    return (
        <div
            className={cn(
                'flex items-end gap-2',
                mio && 'flex-row-reverse',
                continua ? 'mt-1' : 'mt-4',
            )}
        >
            {/* El avatar va solo en el primer mensaje del grupo; en los demás queda el espacio */}
            {continua ? (
                <span className="w-8 shrink-0" />
            ) : (
                <AvatarPersona
                    nombre={mensaje.autor}
                    tono={interno ? 'interno' : deTi ? 'ti' : 'neutro'}
                    className="size-8"
                />
            )}

            <div
                className={cn(
                    'flex max-w-[min(34rem,80%)] min-w-0 flex-col gap-1',
                    mio ? 'items-end' : 'items-start',
                )}
            >
                {!continua && (
                    <div
                        className={cn(
                            'flex items-center gap-1.5 px-1 text-xs',
                            mio && 'flex-row-reverse',
                        )}
                    >
                        <span className="font-semibold">
                            {mio ? 'Tú' : mensaje.autor}
                        </span>
                        {deTi && !mio && (
                            <span className="rounded bg-primary/10 px-1 py-px text-[9px] font-bold tracking-wide text-primary uppercase">
                                TI
                            </span>
                        )}
                        {interno && (
                            <span className="inline-flex items-center gap-0.5 font-medium text-amber-700 dark:text-amber-400">
                                <Lock className="size-3" /> Nota interna
                            </span>
                        )}
                    </div>
                )}

                {mensaje.cuerpo && (
                    <div
                        className={cn(
                            'rounded-2xl px-3.5 py-2 text-sm leading-relaxed break-words whitespace-pre-line shadow-xs',
                            interno
                                ? 'border border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100'
                                : mio
                                  ? 'bg-primary text-primary-foreground'
                                  : 'border bg-card',
                            mio ? 'rounded-br-md' : 'rounded-bl-md',
                        )}
                    >
                        {mensaje.cuerpo}
                    </div>
                )}

                <ListaAdjuntos
                    ticketId={ticketId}
                    adjuntos={mensaje.adjuntos}
                    alinear={mio ? 'fin' : 'inicio'}
                    alCargarImagen={alCargarImagen}
                />

                <time
                    dateTime={mensaje.created_at}
                    title={fechaHora(mensaje.created_at)}
                    className="px-1 text-[10px] text-muted-foreground"
                    suppressHydrationWarning
                >
                    {hora.format(new Date(mensaje.created_at))}
                </time>
            </div>
        </div>
    );
}

// =========================================================
//  Conversación
// =========================================================

/**
 * Chat del ticket: mensajes propios a la derecha, los demás a la izquierda, cambios del ticket como
 * notas centradas. Tiene altura fija con su propio scroll (la página no crece con el hilo) y abre
 * mostrando lo último.
 */
export function Conversacion({
    ticketId,
    estado,
    comentarios,
    historial,
    puedeComentar,
    puedeNotaInterna,
    esperaConfirmacion,
    limites,
}: Props) {
    const [verCambios, setVerCambios] = useState(true);
    const [nuevos, setNuevos] = useState(0);
    // Se remonta el formulario tras enviar para vaciar texto y adjuntos
    const [claveRespuesta, setClaveRespuesta] = useState(0);

    const contenedor = useRef<HTMLDivElement>(null);
    const estaAbajo = useRef(true);
    const cantidadAnterior = useRef<number | null>(null);

    const items: Item[] = [
        ...comentarios.map((c) => ({
            tipo: 'mensaje' as const,
            fecha: c.created_at,
            mensaje: c,
        })),
        ...(verCambios
            ? historial
                  .filter((h) => h.campo !== 'creado')
                  .map((h) => ({
                      tipo: 'evento' as const,
                      fecha: h.created_at,
                      evento: h,
                  }))
            : []),
    ].sort((a, b) => a.fecha.localeCompare(b.fecha));

    const bajar = (suave = false) => {
        const el = contenedor.current;
        if (el)
            el.scrollTo({
                top: el.scrollHeight,
                behavior: suave ? 'smooth' : 'auto',
            });
        estaAbajo.current = true;
        setNuevos(0);
    };

    const alHacerScroll = () => {
        const el = contenedor.current;
        if (!el) return;
        estaAbajo.current =
            el.scrollHeight - el.scrollTop - el.clientHeight < UMBRAL_FONDO;
        if (estaAbajo.current) setNuevos(0);
    };

    // Al abrir: ir al final. Al llegar mensajes: bajar si el usuario ya estaba abajo o si el mensaje es suyo;
    // si estaba leyendo arriba, no moverlo y avisar con el botón de "nuevos".
    useLayoutEffect(() => {
        const cantidad = comentarios.length;
        const anterior = cantidadAnterior.current;
        cantidadAnterior.current = cantidad;

        if (anterior === null) {
            bajar();
            return;
        }
        if (cantidad > anterior) {
            const ultimoEsMio = comentarios[cantidad - 1]?.es_mio;
            if (estaAbajo.current || ultimoEsMio) {
                bajar(true);
            } else {
                setNuevos((n) => n + (cantidad - anterior));
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [comentarios.length]);

    // Mostrar u ocultar los cambios cambia la altura: si estaba abajo, se mantiene abajo
    useEffect(() => {
        if (estaAbajo.current) bajar();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [verCambios]);

    const mantenerAbajo = () => {
        if (estaAbajo.current) bajar();
    };

    const cantidadCambios = historial.filter(
        (h) => h.campo !== 'creado',
    ).length;

    return (
        <section className="flex flex-col overflow-hidden rounded-xl border bg-card shadow-xs">
            {/* Cabecera */}
            <div className="flex items-center justify-between gap-2 border-b bg-muted/30 px-4 py-2.5">
                <h2 className="flex items-center gap-2 text-sm font-semibold">
                    <MessageSquare className="size-4 text-primary" />
                    Conversación
                    {comentarios.length > 0 && (
                        <span className="rounded-full bg-muted px-1.5 text-[11px] font-medium text-muted-foreground tabular-nums">
                            {comentarios.length}
                        </span>
                    )}
                </h2>
                {cantidadCambios > 0 && (
                    <button
                        type="button"
                        onClick={() => setVerCambios((v) => !v)}
                        className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition hover:bg-muted hover:text-foreground"
                    >
                        {verCambios ? (
                            <EyeOff className="size-3.5" />
                        ) : (
                            <Eye className="size-3.5" />
                        )}
                        {verCambios
                            ? 'Ocultar cambios'
                            : `Ver cambios (${cantidadCambios})`}
                    </button>
                )}
            </div>

            {/* Mensajes: altura fija, scroll propio */}
            <div className="relative">
                <div
                    ref={contenedor}
                    onScroll={alHacerScroll}
                    className="h-[clamp(18rem,calc(100vh-24rem),38rem)] overflow-y-auto overscroll-contain bg-muted/10 px-3 pb-4 sm:px-5"
                >
                    {items.length === 0 ? (
                        <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground">
                            <span className="flex size-12 items-center justify-center rounded-full bg-muted">
                                <MessageSquare className="size-5" />
                            </span>
                            <p className="font-medium text-foreground">
                                Aún no hay mensajes
                            </p>
                            <p className="max-w-xs text-xs">
                                {puedeComentar
                                    ? 'Escribe abajo para comunicarte sobre este ticket.'
                                    : 'Aquí aparecerán las respuestas.'}
                            </p>
                        </div>
                    ) : (
                        items.map((item, i) => {
                            const previo = items[i - 1];
                            const nuevoDia =
                                !previo ||
                                claveDia.format(new Date(previo.fecha)) !==
                                    claveDia.format(new Date(item.fecha));

                            // Agrupar con el mensaje anterior si es de la misma persona, del mismo tipo y cercano
                            const continua =
                                item.tipo === 'mensaje' &&
                                !nuevoDia &&
                                previo?.tipo === 'mensaje' &&
                                previo.mensaje.autor === item.mensaje.autor &&
                                previo.mensaje.es_interno ===
                                    item.mensaje.es_interno &&
                                new Date(item.fecha).getTime() -
                                    new Date(previo.fecha).getTime() <
                                    MARGEN_GRUPO_MS;

                            return (
                                <Fragment
                                    key={
                                        item.tipo === 'mensaje'
                                            ? `m-${item.mensaje.id}`
                                            : `e-${item.evento.id}`
                                    }
                                >
                                    {nuevoDia && (
                                        <div className="sticky top-0 z-10 flex justify-center pt-3 pb-1">
                                            <span
                                                className="rounded-full border bg-background/95 px-3 py-0.5 text-[11px] font-medium text-muted-foreground shadow-xs backdrop-blur"
                                                suppressHydrationWarning
                                            >
                                                {etiquetaDia(item.fecha)}
                                            </span>
                                        </div>
                                    )}
                                    {item.tipo === 'mensaje' ? (
                                        <Burbuja
                                            mensaje={item.mensaje}
                                            ticketId={ticketId}
                                            continua={continua}
                                            alCargarImagen={mantenerAbajo}
                                        />
                                    ) : (
                                        <Evento evento={item.evento} />
                                    )}
                                </Fragment>
                            );
                        })
                    )}
                </div>

                {nuevos > 0 && (
                    <button
                        type="button"
                        onClick={() => bajar(true)}
                        className="absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground shadow-lg transition hover:bg-primary/90"
                    >
                        <ArrowDown className="size-3.5" />
                        {nuevos === 1
                            ? '1 mensaje nuevo'
                            : `${nuevos} mensajes nuevos`}
                    </button>
                )}
            </div>

            {/* Respuesta */}
            {puedeComentar ? (
                <Form
                    key={claveRespuesta}
                    {...tickets.comentar.form(ticketId)}
                    options={{ preserveScroll: true }}
                    onSuccess={() => setClaveRespuesta((k) => k + 1)}
                >
                    {({ errors, processing }) => (
                        <CajaRespuesta
                            errores={errors}
                            procesando={processing}
                            notaInterna={puedeNotaInterna}
                            limites={limites}
                        />
                    )}
                </Form>
            ) : (
                <p className="border-t bg-muted/20 px-4 py-3 text-center text-xs text-muted-foreground">
                    {estado === 'cerrado'
                        ? 'El ticket está cerrado. Si el problema vuelve, reábrelo.'
                        : esperaConfirmacion
                          ? 'TI marcó el ticket como resuelto: confírmalo o reábrelo desde el aviso de arriba.'
                          : 'Solo quien reportó y quien atiende el ticket pueden escribir aquí.'}
                </p>
            )}
        </section>
    );
}

/** Barra de escritura: Responder / Nota interna; Ctrl+Enter envía. */
function CajaRespuesta({
    errores,
    procesando,
    notaInterna,
    limites,
}: {
    errores: Record<string, string | undefined>;
    procesando: boolean;
    notaInterna: boolean;
    limites: LimitesAdjuntos;
}) {
    const [esInterno, setEsInterno] = useState(false);

    const pestana = (interno: boolean, etiqueta: string, Icono: LucideIcon) => (
        <button
            type="button"
            onClick={() => setEsInterno(interno)}
            className={cn(
                'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition',
                esInterno === interno
                    ? interno
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-background text-foreground shadow-xs'
                    : 'text-muted-foreground hover:text-foreground',
            )}
        >
            <Icono className="size-3.5" />
            {etiqueta}
        </button>
    );

    return (
        <div
            className={cn(
                'border-t px-3 py-3 transition sm:px-4',
                esInterno
                    ? 'bg-amber-50/70 dark:bg-amber-950/20'
                    : 'bg-background',
            )}
        >
            <input
                type="hidden"
                name="es_interno"
                value={esInterno ? '1' : '0'}
            />
            {notaInterna && (
                <div className="mb-2 inline-flex rounded-lg bg-muted p-0.5">
                    {pestana(false, 'Responder', MessageSquare)}
                    {pestana(true, 'Nota interna', Lock)}
                </div>
            )}
            <div
                className={cn(
                    'rounded-xl border bg-background transition focus-within:ring-2',
                    esInterno
                        ? 'border-amber-300 focus-within:ring-amber-200 dark:border-amber-900'
                        : 'focus-within:border-primary/50 focus-within:ring-primary/10',
                )}
            >
                <Textarea
                    name="cuerpo"
                    rows={2}
                    maxLength={10000}
                    placeholder={
                        esInterno
                            ? 'Nota solo para TI: quien reportó no la verá.'
                            : 'Escribe un mensaje…'
                    }
                    className="max-h-40 min-h-[3.25rem] resize-none border-0 bg-transparent px-3.5 py-2.5 shadow-none focus-visible:ring-0"
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                            e.preventDefault();
                            e.currentTarget.form?.requestSubmit();
                        }
                    }}
                />
                <div className="flex items-center justify-between gap-2 px-2 pb-2">
                    <div className="min-w-0 flex-1">
                        <AdjuntosInput
                            limites={limites}
                            errores={errores}
                            compacto
                        />
                    </div>
                    <span className="hidden text-[10px] text-muted-foreground sm:inline">
                        Ctrl + Enter para enviar
                    </span>
                    <Button
                        type="submit"
                        size="sm"
                        disabled={procesando}
                        className={cn(
                            'rounded-lg',
                            esInterno &&
                                'bg-amber-600 text-white hover:bg-amber-700',
                        )}
                    >
                        {procesando ? (
                            <Spinner />
                        ) : (
                            <Send className="h-3.5 w-3.5" />
                        )}
                        {esInterno ? 'Guardar nota' : 'Enviar'}
                    </Button>
                </div>
            </div>
            <InputError message={errores.cuerpo} className="mt-1.5" />
        </div>
    );
}
