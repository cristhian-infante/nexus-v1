// resources/js/pages/soporte/tickets/Show.tsx
import { Form, Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import {
    ArrowLeft,
    CircleCheckBig,
    Hand,
    type LucideIcon,
    PencilLine,
    RotateCcw,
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
import type { TicketsShowProps } from './types';
import {
    AvatarPersona,
    EstadoBadge,
    Fecha,
    fechaHora,
    IconoCategoria,
    PrioridadBadge,
    ProgresoTicket,
} from './components/badges';
import { Conversacion } from './components/Conversacion';
import { EquipoBuscador } from './components/EquipoBuscador';
import { ListaAdjuntos } from './components/ListaAdjuntos';
import { SelectCampo } from './components/SelectCampo';
import { IndicadorEnVivo, useTicketEnVivo } from './components/tiempo-real';

// =========================================================
//  Piezas
// =========================================================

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
    const enVivo = useTicketEnVivo(ticket.id, puede.verNotasInternas);
    const [reabrirOpen, setReabrirOpen] = useState(false);
    const [estadoElegido, setEstadoElegido] = useState<string>(ticket.estado);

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
                                    <IndicadorEnVivo
                                        conectado={enVivo}
                                        className="ml-3 align-middle"
                                    />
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

                        {/* Reporte original */}
                        <Card className="gap-0 overflow-hidden py-0 shadow-xs">
                            <div className="flex items-center gap-3 border-b bg-muted/30 px-4 py-2.5">
                                <AvatarPersona
                                    nombre={ticket.creador}
                                    className="size-7"
                                />
                                <p className="min-w-0 text-xs text-muted-foreground">
                                    <span className="text-sm font-semibold text-foreground">
                                        {ticket.creador}
                                    </span>{' '}
                                    describió el problema ·{' '}
                                    <Fecha iso={ticket.created_at} />
                                </p>
                            </div>
                            <CardContent className="space-y-3 px-4 py-3">
                                <p className="text-sm leading-relaxed whitespace-pre-line">
                                    {ticket.descripcion}
                                </p>
                                <ListaAdjuntos
                                    ticketId={ticket.id}
                                    adjuntos={ticket.adjuntos}
                                />
                            </CardContent>
                        </Card>

                        <Conversacion
                            ticketId={ticket.id}
                            estado={ticket.estado}
                            comentarios={comentarios}
                            historial={historial}
                            puedeComentar={puede.comentar}
                            puedeNotaInterna={puede.notaInterna}
                            esperaConfirmacion={puede.confirmar}
                            limites={limitesAdjuntos}
                        />
                    </div>

                    {/* Panel lateral */}
                    <aside className="flex flex-col gap-4 lg:sticky lg:top-4">
                        {puede.gestionar && (
                            <Panel titulo="Gestión" icono={PencilLine}>
                                <Form
                                    // Si otra persona cambia el ticket, se remonta con los valores nuevos
                                    key={`${ticket.estado}-${ticket.prioridad}-${ticket.asignado_id ?? ''}-${ticket.equipo?.id ?? ''}`}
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
                                            <div className="grid gap-1.5">
                                                <Label className="text-xs">
                                                    Equipo relacionado
                                                </Label>
                                                <EquipoBuscador
                                                    actual={
                                                        ticket.equipo
                                                            ? {
                                                                  id: ticket
                                                                      .equipo
                                                                      .id,
                                                                  etiqueta:
                                                                      ticket
                                                                          .equipo
                                                                          .etiqueta,
                                                                  descripcion: [
                                                                      ticket
                                                                          .equipo
                                                                          .tipo,
                                                                      ticket
                                                                          .equipo
                                                                          .modelo,
                                                                  ]
                                                                      .filter(
                                                                          Boolean,
                                                                      )
                                                                      .join(
                                                                          ' · ',
                                                                      ),
                                                              }
                                                            : null
                                                    }
                                                />
                                            </div>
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

TicketsShow.layout = (props: TicketsShowProps) => ({
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Tickets', href: tickets.index() },
        { title: props.ticket?.codigo ?? 'Detalle', href: '#' },
    ],
});
