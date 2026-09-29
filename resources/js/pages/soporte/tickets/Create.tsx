// resources/js/pages/soporte/tickets/Create.tsx
import { Form, Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import {
    ArrowLeft,
    CheckCircle2,
    Headset,
    LayoutGrid,
    Lightbulb,
    type LucideIcon,
    Send,
} from 'lucide-react';
import { dashboard } from '@/routes';
import tickets from '@/routes/soporte/tickets';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type { GrupoTicket, TicketsCreateProps } from './types';
import { AdjuntosInput } from './components/AdjuntosInput';
import { IconoCategoria } from './components/badges';
import { SelectCampo } from './components/SelectCampo';

const GRUPOS: {
    value: GrupoTicket;
    titulo: string;
    descripcion: string;
    icono: LucideIcon;
}[] = [
    {
        value: 'soporte',
        titulo: 'Soporte técnico',
        descripcion: 'Equipos, red, correo, Office, impresoras',
        icono: Headset,
    },
    {
        value: 'apps',
        titulo: 'SIGA y aplicaciones',
        descripcion: 'El ERP SIGA y las apps web o móviles',
        icono: LayoutGrid,
    },
];

const PASOS_ATENCION = [
    'TI recibe tu ticket y lo asigna a un técnico.',
    'Te escribimos aquí si necesitamos más datos.',
    'Cuando esté resuelto, te pediremos confirmarlo.',
];

const CONSEJOS = [
    'Indica desde cuándo ocurre y si le pasa a alguien más.',
    'Copia el mensaje de error tal como aparece.',
    'Adjunta una captura de pantalla: ahorra muchas preguntas.',
];

const MAX_TITULO = 200;

function Seccion({
    numero,
    titulo,
    descripcion,
    children,
}: {
    numero: number;
    titulo: string;
    descripcion: string;
    children: React.ReactNode;
}) {
    return (
        <Card className="gap-0 overflow-hidden py-0 shadow-xs">
            <CardHeader className="flex flex-row items-center gap-3 border-b bg-muted/30 px-5 py-3.5">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {numero}
                </span>
                <div>
                    <CardTitle className="text-sm font-semibold">
                        {titulo}
                    </CardTitle>
                    <p className="text-xs text-muted-foreground">
                        {descripcion}
                    </p>
                </div>
            </CardHeader>
            <CardContent className="space-y-5 p-5">{children}</CardContent>
        </Card>
    );
}

/** Tarjeta seleccionable (tipo y categoría). */
function Opcion({
    activa,
    onClick,
    icono,
    titulo,
    descripcion,
    grande,
}: {
    activa: boolean;
    onClick: () => void;
    icono: React.ReactNode;
    titulo: string;
    descripcion?: string | null;
    grande?: boolean;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={activa}
            className={cn(
                'relative flex items-start gap-3 rounded-xl border bg-background text-left transition',
                grande ? 'p-4' : 'p-3',
                activa
                    ? 'border-primary bg-primary/[0.04] ring-2 ring-primary/20'
                    : 'hover:border-primary/40 hover:bg-muted/40',
            )}
        >
            <span
                className={cn(
                    'flex shrink-0 items-center justify-center rounded-lg transition',
                    grande ? 'size-10' : 'size-8',
                    activa
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-primary/10 text-primary',
                )}
            >
                {icono}
            </span>
            <span className="min-w-0 pr-5">
                <span
                    className={cn(
                        'block font-medium',
                        grande ? 'text-sm' : 'text-[13px]',
                    )}
                >
                    {titulo}
                </span>
                {descripcion && (
                    <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                        {descripcion}
                    </span>
                )}
            </span>
            {activa && (
                <CheckCircle2 className="absolute top-3 right-3 size-4 text-primary" />
            )}
        </button>
    );
}

export default function TicketsCreate({
    categorias,
    modulosSiga,
    aplicaciones,
    actualizacionesSiga,
    sedes,
    sedeUsuario,
    misEquipos,
    limitesAdjuntos,
}: TicketsCreateProps) {
    const [grupo, setGrupo] = useState<GrupoTicket>('soporte');
    const [categoriaId, setCategoriaId] = useState<number | null>(null);
    const [largoTitulo, setLargoTitulo] = useState(0);

    const categoriasDelGrupo = categorias.filter((c) => c.grupo === grupo);
    const categoria = categorias.find((c) => c.id === categoriaId) ?? null;

    const elegirGrupo = (g: GrupoTicket) => {
        setGrupo(g);
        setCategoriaId(null);
    };

    return (
        <>
            <Head title="Nuevo ticket" />
            <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 p-4 md:p-6">
                <div className="flex items-start gap-3">
                    <Button
                        variant="outline"
                        size="icon"
                        asChild
                        className="mt-1 shrink-0"
                    >
                        <Link
                            href={tickets.index()}
                            aria-label="Volver a tickets"
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                            Mesa de ayuda
                        </p>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Nuevo ticket
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Cuéntanos qué pasa y el equipo de TI se encargará.
                        </p>
                    </div>
                </div>

                <div className="grid items-start gap-5 lg:grid-cols-[1fr_18rem]">
                    <Form
                        {...tickets.store.form()}
                        className="flex min-w-0 flex-col gap-5"
                    >
                        {({ errors, processing }) => (
                            <>
                                <Seccion
                                    numero={1}
                                    titulo="¿Con qué necesitas ayuda?"
                                    descripcion="Elige el tipo y la categoría que mejor describa tu problema."
                                >
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        {GRUPOS.map(
                                            ({
                                                value,
                                                titulo,
                                                descripcion,
                                                icono: Icono,
                                            }) => (
                                                <Opcion
                                                    key={value}
                                                    grande
                                                    activa={grupo === value}
                                                    onClick={() =>
                                                        elegirGrupo(value)
                                                    }
                                                    icono={
                                                        <Icono className="size-5" />
                                                    }
                                                    titulo={titulo}
                                                    descripcion={descripcion}
                                                />
                                            ),
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Categoría</Label>
                                        <input
                                            type="hidden"
                                            name="categoria_id"
                                            value={categoriaId ?? ''}
                                        />
                                        <div className="grid gap-2 sm:grid-cols-2">
                                            {categoriasDelGrupo.map((c) => (
                                                <Opcion
                                                    key={c.id}
                                                    activa={
                                                        categoriaId === c.id
                                                    }
                                                    onClick={() =>
                                                        setCategoriaId(c.id)
                                                    }
                                                    icono={
                                                        <IconoCategoria
                                                            icono={c.icono}
                                                            className="size-4"
                                                        />
                                                    }
                                                    titulo={c.nombre}
                                                    descripcion={c.descripcion}
                                                />
                                            ))}
                                        </div>
                                        <InputError
                                            message={errors.categoria_id}
                                        />
                                    </div>

                                    {/* Preguntas propias de la categoría */}
                                    {categoria?.pregunta === 'modulo_siga' && (
                                        <div className="grid gap-4 rounded-xl border border-dashed bg-muted/20 p-4 sm:grid-cols-2">
                                            <div className="grid gap-1.5">
                                                <Label htmlFor="modulo_siga_id">
                                                    Módulo de SIGA
                                                </Label>
                                                <SelectCampo
                                                    name="modulo_siga_id"
                                                    placeholder="No estoy seguro"
                                                    vacio="No estoy seguro"
                                                    opciones={modulosSiga.map(
                                                        (m) => ({
                                                            value: String(m.id),
                                                            label: m.nombre,
                                                        }),
                                                    )}
                                                />
                                                <InputError
                                                    message={
                                                        errors.modulo_siga_id
                                                    }
                                                />
                                            </div>
                                            <div className="grid gap-1.5">
                                                <Label htmlFor="actualizacion_siga">
                                                    ¿Es un pedido de
                                                    actualización?
                                                </Label>
                                                <SelectCampo
                                                    name="actualizacion_siga"
                                                    placeholder="No, es otro problema"
                                                    vacio="No, es otro problema"
                                                    opciones={
                                                        actualizacionesSiga
                                                    }
                                                />
                                                <InputError
                                                    message={
                                                        errors.actualizacion_siga
                                                    }
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {categoria?.pregunta === 'aplicacion' && (
                                        <div className="grid gap-1.5 rounded-xl border border-dashed bg-muted/20 p-4">
                                            <Label htmlFor="aplicacion_interna_id">
                                                ¿Qué aplicación?
                                            </Label>
                                            <SelectCampo
                                                name="aplicacion_interna_id"
                                                placeholder="Elige la aplicación"
                                                vacio="Otra / no está en la lista"
                                                opciones={aplicaciones.map(
                                                    (a) => ({
                                                        value: String(a.id),
                                                        label: a.nombre,
                                                    }),
                                                )}
                                            />
                                            <InputError
                                                message={
                                                    errors.aplicacion_interna_id
                                                }
                                            />
                                        </div>
                                    )}
                                </Seccion>

                                <Seccion
                                    numero={2}
                                    titulo="Describe el problema"
                                    descripcion="Mientras más detalle, más rápido lo resolvemos."
                                >
                                    <div className="grid gap-1.5">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="titulo">
                                                Asunto
                                            </Label>
                                            <span className="text-xs text-muted-foreground tabular-nums">
                                                {largoTitulo}/{MAX_TITULO}
                                            </span>
                                        </div>
                                        <Input
                                            id="titulo"
                                            name="titulo"
                                            maxLength={MAX_TITULO}
                                            onChange={(e) =>
                                                setLargoTitulo(
                                                    e.target.value.length,
                                                )
                                            }
                                            placeholder="Ej.: La impresora del segundo piso no imprime"
                                        />
                                        <InputError message={errors.titulo} />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="descripcion">
                                            Detalle
                                        </Label>
                                        <Textarea
                                            id="descripcion"
                                            name="descripcion"
                                            rows={7}
                                            maxLength={10000}
                                            className="resize-y"
                                            placeholder="¿Qué pasa? ¿Desde cuándo? ¿Aparece algún mensaje de error?"
                                        />
                                        <InputError
                                            message={errors.descripcion}
                                        />
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="grid gap-1.5">
                                            <Label htmlFor="sede_id">
                                                Sede
                                            </Label>
                                            <SelectCampo
                                                name="sede_id"
                                                placeholder="Elige tu sede"
                                                vacio="Sin especificar"
                                                valorInicial={
                                                    sedeUsuario
                                                        ? String(sedeUsuario)
                                                        : undefined
                                                }
                                                opciones={sedes.map((s) => ({
                                                    value: String(s.id),
                                                    label: s.nombre,
                                                }))}
                                            />
                                            <InputError
                                                message={errors.sede_id}
                                            />
                                        </div>

                                        {misEquipos.length > 0 && (
                                            <div className="grid gap-1.5">
                                                <Label htmlFor="equipo_id">
                                                    Equipo afectado
                                                </Label>
                                                <SelectCampo
                                                    name="equipo_id"
                                                    placeholder="No es sobre un equipo"
                                                    vacio="No es sobre un equipo"
                                                    opciones={misEquipos.map(
                                                        (e) => ({
                                                            value: String(e.id),
                                                            label: `${e.etiqueta} · ${e.descripcion}`,
                                                        }),
                                                    )}
                                                />
                                                <InputError
                                                    message={errors.equipo_id}
                                                />
                                            </div>
                                        )}
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label>Archivos adjuntos</Label>
                                        <AdjuntosInput
                                            limites={limitesAdjuntos}
                                            errores={errors}
                                        />
                                    </div>
                                </Seccion>

                                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
                                    <Button variant="ghost" asChild>
                                        <Link href={tickets.index()}>
                                            Cancelar
                                        </Link>
                                    </Button>
                                    <Button
                                        type="submit"
                                        size="lg"
                                        disabled={processing || !categoriaId}
                                        className="shadow-sm"
                                    >
                                        {processing ? (
                                            <Spinner />
                                        ) : (
                                            <Send className="mr-1.5 h-4 w-4" />
                                        )}
                                        Enviar ticket
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>

                    {/* Guía lateral */}
                    <aside className="flex flex-col gap-4 lg:sticky lg:top-4">
                        <Card className="gap-0 py-0 shadow-xs">
                            <CardContent className="p-5">
                                <h2 className="text-sm font-semibold">
                                    ¿Qué pasa después?
                                </h2>
                                <ol className="mt-3 space-y-3">
                                    {PASOS_ATENCION.map((paso, i) => (
                                        <li
                                            key={paso}
                                            className="flex gap-3 text-sm"
                                        >
                                            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
                                                {i + 1}
                                            </span>
                                            <span className="text-muted-foreground">
                                                {paso}
                                            </span>
                                        </li>
                                    ))}
                                </ol>
                            </CardContent>
                        </Card>

                        <Card className="gap-0 border-amber-200 bg-amber-50/50 py-0 shadow-xs dark:border-amber-900/60 dark:bg-amber-950/20">
                            <CardContent className="p-5">
                                <h2 className="flex items-center gap-2 text-sm font-semibold">
                                    <Lightbulb className="size-4 text-amber-500" />
                                    Para un buen reporte
                                </h2>
                                <ul className="mt-3 space-y-2">
                                    {CONSEJOS.map((consejo) => (
                                        <li
                                            key={consejo}
                                            className="flex gap-2 text-sm text-muted-foreground"
                                        >
                                            <span className="mt-2 size-1 shrink-0 rounded-full bg-amber-500" />
                                            {consejo}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </aside>
                </div>
            </div>
        </>
    );
}

TicketsCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Tickets', href: tickets.index() },
        { title: 'Nuevo', href: tickets.create() },
    ],
};
