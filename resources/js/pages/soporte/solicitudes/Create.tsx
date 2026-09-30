// resources/js/pages/soporte/solicitudes/Create.tsx
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    Plus,
    Lock,
    Send,
    Trash2,
    User,
    UserPlus,
} from 'lucide-react';
import { dashboard } from '@/routes';
import solicitudes from '@/routes/soporte/solicitudes';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type { Opcion, SolicitudesCreateProps } from './types';
import { BLOQUES } from './components/comunes';

type Bloque = keyof typeof BLOQUES;
const NINGUNO = 'ninguno';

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

function Campo({
    label,
    error,
    children,
    className,
}: {
    label: string;
    error?: string;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div className={cn('grid gap-1.5', className)}>
            <Label className="text-xs">{label}</Label>
            {children}
            <InputError message={error} />
        </div>
    );
}

function Selector({
    valor,
    onCambiar,
    opciones,
    placeholder,
    vacio,
}: {
    valor: string;
    onCambiar: (v: string) => void;
    opciones: Opcion[];
    placeholder: string;
    vacio?: string;
}) {
    return (
        <Select
            value={valor || NINGUNO}
            onValueChange={(v) => onCambiar(v === NINGUNO ? '' : v)}
        >
            <SelectTrigger className="w-full">
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
                {vacio && <SelectItem value={NINGUNO}>{vacio}</SelectItem>}
                {opciones.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                        {o.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}

/** Lista de casillas para elegir varios valores (empresas, licencias, herramientas). */
function Casillas({
    opciones,
    elegidos,
    onCambiar,
}: {
    opciones: Opcion[];
    elegidos: string[];
    onCambiar: (v: string[]) => void;
}) {
    return (
        <div className="flex flex-wrap gap-2">
            {opciones.map((o) => {
                const activo = elegidos.includes(o.value);
                return (
                    <label
                        key={o.value}
                        className={cn(
                            'flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition',
                            activo
                                ? 'border-primary bg-primary/5'
                                : 'hover:bg-muted/50',
                        )}
                    >
                        <Checkbox
                            checked={activo}
                            onCheckedChange={() =>
                                onCambiar(
                                    activo
                                        ? elegidos.filter((x) => x !== o.value)
                                        : [...elegidos, o.value],
                                )
                            }
                        />
                        {o.label}
                    </label>
                );
            })}
        </div>
    );
}

/** Datos de quien pide para sí mismo: vienen de su ficha de persona y no se pueden cambiar. */
function FichaPersona({
    yo,
    empresa,
    sede,
    area,
}: {
    yo: SolicitudesCreateProps['yo'];
    empresa?: string;
    sede?: string;
    area?: string;
}) {
    const datos = [
        ['Persona', yo.nombre],
        ['Documento de identidad', yo.documento],
        ['Cargo', yo.cargo],
        ['Empresa', empresa],
        ['Sede', sede],
        ['Área', area],
        ['Jefe inmediato', yo.jefe],
    ] as const;

    return (
        <div className="rounded-xl border bg-muted/30 p-4 sm:col-span-2">
            <div className="mb-3 flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-xs font-semibold">
                    <Lock className="size-3.5 text-muted-foreground" /> Tus
                    datos
                </p>
                <p className="text-[11px] text-muted-foreground">
                    Salen de tu ficha y del AD. Si algo no es correcto, avísale
                    a TI.
                </p>
            </div>
            <dl className="grid gap-3 sm:grid-cols-2">
                {datos.map(([etiqueta, valor]) => (
                    <div
                        key={etiqueta}
                        className={
                            etiqueta === 'Persona' ? 'sm:col-span-2' : undefined
                        }
                    >
                        <dt className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                            {etiqueta}
                        </dt>
                        <dd
                            className={
                                valor
                                    ? 'text-sm font-medium'
                                    : 'text-sm text-muted-foreground italic'
                            }
                        >
                            {valor || 'Sin registrar'}
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

export default function SolicitudesCreate({
    areas,
    areaSugerida,
    empresas,
    sedes,
    modulosSiga,
    yo,
    opciones,
}: SolicitudesCreateProps) {
    const [activos, setActivos] = useState<Bloque[]>([]);

    const { data, setData, transform, post, processing, errors } = useForm({
        para_quien: 'para_mi',
        persona_nombre: '',
        fecha_ingreso: '',
        documento: yo.documento ?? '',
        cargo: yo.cargo ?? '',
        empresa_id: yo.empresa_id ? String(yo.empresa_id) : '',
        area_id: areaSugerida ? String(areaSugerida) : '',
        sede_id: yo.sede_id ? String(yo.sede_id) : '',
        supervisor: '',
        contacto: '',
        canal_notificacion: 'teams',
        correo: { tipo: 'personal', licencias: [] as string[], detalle: '' },
        siga: {
            empresas: [] as string[],
            accesos: [{ modulo_siga_id: '', permiso: 'lectura' }],
            detalle: '',
        },
        sap: { empresas: [] as string[], modo: 'lectura', detalle: '' },
        ia: {
            claude: false,
            chatgpt: false,
            gemini: false,
            copilot: false,
            detalle: '',
        } as Record<string, boolean | string>,
        equipo: {
            laptop: false,
            pc: false,
            impresora: false,
            tablet: false,
            otros: false,
            telefonia: 'ninguna',
            detalle: '',
        } as Record<string, boolean | string>,
    });
    const e = errors as Record<string, string | undefined>;

    // Solo viajan los bloques encendidos
    transform((d) => {
        const envio: Record<string, unknown> = { ...d };
        (Object.keys(BLOQUES) as Bloque[]).forEach((b) => {
            if (!activos.includes(b)) delete envio[b];
        });
        return envio;
    });

    const alternar = (b: Bloque) =>
        setActivos((a) =>
            a.includes(b) ? a.filter((x) => x !== b) : [...a, b],
        );
    const areaDelAd = areas.find((a) => a.id === areaSugerida);
    const area =
        data.para_quien === 'para_mi' && areaDelAd
            ? areaDelAd
            : areas.find((a) => String(a.id) === data.area_id);
    const esNuevo = data.para_quien === 'ingreso_nuevo';

    const cambiarPara = (valor: string) => {
        setData((d) => ({
            ...d,
            para_quien: valor,
            // Para un ingreso nuevo no sirven los datos de quien pide
            documento: valor === 'para_mi' ? (yo.documento ?? '') : '',
            cargo: valor === 'para_mi' ? (yo.cargo ?? '') : '',
        }));
    };

    const empresasSiga = empresas
        .filter((x) => x.aplica_siga)
        .map((x) => ({
            value: String(x.id),
            label: x.abreviatura || x.razon_social,
        }));
    const empresasSap = empresas
        .filter((x) => x.aplica_sap)
        .map((x) => ({
            value: String(x.id),
            label: x.abreviatura || x.razon_social,
        }));

    return (
        <>
            <Head title="Nueva solicitud" />
            <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 p-4 md:p-6">
                <div className="flex items-start gap-3">
                    <Button
                        variant="outline"
                        size="icon"
                        asChild
                        className="mt-1 shrink-0"
                    >
                        <Link
                            href={solicitudes.index()}
                            aria-label="Volver a solicitudes"
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                            Mesa de ayuda
                        </p>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Nueva solicitud
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Pide accesos o equipos para ti o para una persona
                            que ingresa.
                        </p>
                    </div>
                </div>

                <form
                    onSubmit={(ev) => {
                        ev.preventDefault();
                        post(solicitudes.store.url());
                    }}
                    className="grid items-start gap-5 lg:grid-cols-[1fr_18rem]"
                >
                    <div className="flex min-w-0 flex-col gap-5">
                        <Seccion
                            numero={1}
                            titulo="¿Para quién es?"
                            descripcion="Los datos de la persona y el área, que decide quién aprueba."
                        >
                            <div className="grid gap-3 sm:grid-cols-2">
                                {[
                                    {
                                        valor: 'para_mi',
                                        titulo: 'Para mí',
                                        texto: 'Accesos o equipos para mi trabajo',
                                        icono: User,
                                    },
                                    {
                                        valor: 'ingreso_nuevo',
                                        titulo: 'Para un ingreso nuevo',
                                        texto: 'Una persona que se incorpora al equipo',
                                        icono: UserPlus,
                                    },
                                ].map(
                                    ({
                                        valor,
                                        titulo,
                                        texto,
                                        icono: Icono,
                                    }) => (
                                        <button
                                            key={valor}
                                            type="button"
                                            onClick={() => cambiarPara(valor)}
                                            className={cn(
                                                'relative flex items-start gap-3 rounded-xl border p-4 text-left transition',
                                                data.para_quien === valor
                                                    ? 'border-primary bg-primary/[0.04] ring-2 ring-primary/20'
                                                    : 'hover:border-primary/40 hover:bg-muted/40',
                                            )}
                                        >
                                            <span
                                                className={cn(
                                                    'flex size-10 shrink-0 items-center justify-center rounded-lg',
                                                    data.para_quien === valor
                                                        ? 'bg-primary text-primary-foreground'
                                                        : 'bg-primary/10 text-primary',
                                                )}
                                            >
                                                <Icono className="size-5" />
                                            </span>
                                            <span>
                                                <span className="block text-sm font-medium">
                                                    {titulo}
                                                </span>
                                                <span className="block text-xs text-muted-foreground">
                                                    {texto}
                                                </span>
                                            </span>
                                            {data.para_quien === valor && (
                                                <CheckCircle2 className="absolute top-3 right-3 size-4 text-primary" />
                                            )}
                                        </button>
                                    ),
                                )}
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                {esNuevo ? (
                                    <>
                                        <Campo
                                            label="Nombre completo de quien ingresa"
                                            error={e.persona_nombre}
                                        >
                                            <Input
                                                value={data.persona_nombre}
                                                onChange={(ev) =>
                                                    setData(
                                                        'persona_nombre',
                                                        ev.target.value,
                                                    )
                                                }
                                                maxLength={150}
                                            />
                                        </Campo>
                                        <Campo
                                            label="Fecha de ingreso"
                                            error={e.fecha_ingreso}
                                        >
                                            <Input
                                                type="date"
                                                value={data.fecha_ingreso}
                                                onChange={(ev) =>
                                                    setData(
                                                        'fecha_ingreso',
                                                        ev.target.value,
                                                    )
                                                }
                                            />
                                        </Campo>
                                    </>
                                ) : (
                                    <FichaPersona
                                        yo={yo}
                                        area={areaDelAd?.nombre}
                                        empresa={
                                            empresas.find(
                                                (x) => x.id === yo.empresa_id,
                                            )?.razon_social
                                        }
                                        sede={
                                            sedes.find(
                                                (x) => x.id === yo.sede_id,
                                            )?.nombre
                                        }
                                    />
                                )}
                                {/* Para uno mismo estos datos salen de la ficha y no se editan */}
                                {esNuevo && (
                                    <>
                                        <Campo
                                            label="Documento de identidad"
                                            error={e.documento}
                                        >
                                            <Input
                                                value={data.documento}
                                                onChange={(ev) =>
                                                    setData(
                                                        'documento',
                                                        ev.target.value,
                                                    )
                                                }
                                                maxLength={20}
                                            />
                                        </Campo>
                                        <Campo label="Cargo" error={e.cargo}>
                                            <Input
                                                value={data.cargo}
                                                onChange={(ev) =>
                                                    setData(
                                                        'cargo',
                                                        ev.target.value,
                                                    )
                                                }
                                                maxLength={150}
                                            />
                                        </Campo>
                                        <Campo
                                            label="Empresa donde labora"
                                            error={e.empresa_id}
                                        >
                                            <Selector
                                                valor={data.empresa_id}
                                                onCambiar={(v) =>
                                                    setData('empresa_id', v)
                                                }
                                                placeholder="Elige la empresa"
                                                vacio="Sin especificar"
                                                opciones={empresas.map((x) => ({
                                                    value: String(x.id),
                                                    label: x.razon_social,
                                                }))}
                                            />
                                        </Campo>
                                        <Campo label="Sede" error={e.sede_id}>
                                            <Selector
                                                valor={data.sede_id}
                                                onCambiar={(v) =>
                                                    setData('sede_id', v)
                                                }
                                                placeholder="Elige la sede"
                                                vacio="Sin especificar"
                                                opciones={sedes.map((x) => ({
                                                    value: String(x.id),
                                                    label: x.nombre,
                                                }))}
                                            />
                                        </Campo>
                                    </>
                                )}
                                {esNuevo && (
                                    <Campo
                                        label="Jefe inmediato de quien ingresa (opcional)"
                                        error={e.supervisor}
                                    >
                                        <Input
                                            value={data.supervisor}
                                            onChange={(ev) =>
                                                setData(
                                                    'supervisor',
                                                    ev.target.value,
                                                )
                                            }
                                            maxLength={150}
                                            placeholder="Para coordinar la entrega; no aprueba la solicitud"
                                        />
                                    </Campo>
                                )}
                                <Campo
                                    label="Celular o correo alternativo"
                                    error={e.contacto}
                                >
                                    <Input
                                        value={data.contacto}
                                        onChange={(ev) =>
                                            setData('contacto', ev.target.value)
                                        }
                                        maxLength={150}
                                    />
                                </Campo>
                            </div>

                            <div className="grid gap-4 rounded-xl border border-dashed bg-muted/20 p-4 sm:grid-cols-2">
                                {(esNuevo || !areaDelAd) && (
                                    <Campo
                                        label={
                                            esNuevo
                                                ? 'Área de quien ingresa'
                                                : 'Tu área'
                                        }
                                        error={e.area_id}
                                    >
                                        {!esNuevo && (
                                            <p className="text-[11px] text-amber-600">
                                                {yo.area_ad
                                                    ? `Tu departamento en el AD (${yo.area_ad}) no coincide con ningún área: elígela.`
                                                    : 'No encontramos tu área en el AD: elígela.'}
                                            </p>
                                        )}
                                        <Selector
                                            valor={data.area_id}
                                            onCambiar={(v) =>
                                                setData('area_id', v)
                                            }
                                            placeholder="Elige el área"
                                            opciones={areas.map((a) => ({
                                                value: String(a.id),
                                                label: a.nombre,
                                            }))}
                                        />
                                    </Campo>
                                )}
                                <Campo
                                    label="¿Cómo te avisamos?"
                                    error={e.canal_notificacion}
                                >
                                    <Selector
                                        valor={data.canal_notificacion}
                                        onCambiar={(v) =>
                                            setData('canal_notificacion', v)
                                        }
                                        placeholder="Canal"
                                        opciones={opciones.canales}
                                    />
                                </Campo>
                                {area && (
                                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground sm:col-span-2">
                                        <span className="font-medium text-foreground">
                                            Aprobarán:
                                        </span>
                                        {area.jefe &&
                                            area.jefe !== area.gerente && (
                                                <>
                                                    <span className="rounded-full bg-background px-2 py-0.5 ring-1 ring-border">
                                                        {area.jefe} · jefe
                                                    </span>
                                                    <ArrowRight className="size-3" />
                                                </>
                                            )}
                                        <span className="rounded-full bg-background px-2 py-0.5 ring-1 ring-border">
                                            {area.gerente ??
                                                'Sin gerente configurado'}{' '}
                                            · gerente
                                        </span>
                                        <ArrowRight className="size-3" />
                                        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-primary">
                                            TI atiende
                                        </span>
                                    </div>
                                )}
                            </div>
                        </Seccion>

                        <Seccion
                            numero={2}
                            titulo="¿Qué necesita?"
                            descripcion="Activa lo que se pide; puedes combinar varias cosas."
                        >
                            <InputError message={e.bloques} />
                            <div className="space-y-3">
                                {(Object.keys(BLOQUES) as Bloque[]).map((b) => {
                                    const {
                                        titulo,
                                        descripcion,
                                        icono: Icono,
                                    } = BLOQUES[b];
                                    const activo = activos.includes(b);
                                    return (
                                        <div
                                            key={b}
                                            className={cn(
                                                'overflow-hidden rounded-xl border transition',
                                                activo &&
                                                    'border-primary/50 ring-1 ring-primary/20',
                                            )}
                                        >
                                            <label
                                                className={cn(
                                                    'flex cursor-pointer items-center gap-3 px-4 py-3',
                                                    activo
                                                        ? 'bg-primary/[0.04]'
                                                        : 'hover:bg-muted/40',
                                                )}
                                            >
                                                <span
                                                    className={cn(
                                                        'flex size-9 shrink-0 items-center justify-center rounded-lg',
                                                        activo
                                                            ? 'bg-primary text-primary-foreground'
                                                            : 'bg-primary/10 text-primary',
                                                    )}
                                                >
                                                    <Icono className="size-[18px]" />
                                                </span>
                                                <span className="min-w-0 flex-1">
                                                    <span className="block text-sm font-medium">
                                                        {titulo}
                                                    </span>
                                                    <span className="block text-xs text-muted-foreground">
                                                        {descripcion}
                                                    </span>
                                                </span>
                                                <Switch
                                                    checked={activo}
                                                    onCheckedChange={() =>
                                                        alternar(b)
                                                    }
                                                />
                                            </label>

                                            {activo && (
                                                <div className="space-y-4 border-t px-4 py-4">
                                                    {b === 'correo' && (
                                                        <>
                                                            <Campo
                                                                label="Tipo de cuenta"
                                                                error={
                                                                    e[
                                                                        'correo.tipo'
                                                                    ]
                                                                }
                                                            >
                                                                <Casillas
                                                                    opciones={
                                                                        opciones.tiposCorreo
                                                                    }
                                                                    elegidos={[
                                                                        data
                                                                            .correo
                                                                            .tipo,
                                                                    ]}
                                                                    onCambiar={(
                                                                        v,
                                                                    ) =>
                                                                        setData(
                                                                            'correo',
                                                                            {
                                                                                ...data.correo,
                                                                                tipo:
                                                                                    v[
                                                                                        v.length -
                                                                                            1
                                                                                    ] ??
                                                                                    'personal',
                                                                            },
                                                                        )
                                                                    }
                                                                />
                                                            </Campo>
                                                            <Campo
                                                                label="Licencias adicionales"
                                                                error={
                                                                    e[
                                                                        'correo.licencias'
                                                                    ]
                                                                }
                                                            >
                                                                <Casillas
                                                                    opciones={
                                                                        opciones.licencias
                                                                    }
                                                                    elegidos={
                                                                        data
                                                                            .correo
                                                                            .licencias
                                                                    }
                                                                    onCambiar={(
                                                                        v,
                                                                    ) =>
                                                                        setData(
                                                                            'correo',
                                                                            {
                                                                                ...data.correo,
                                                                                licencias:
                                                                                    v,
                                                                            },
                                                                        )
                                                                    }
                                                                />
                                                            </Campo>
                                                        </>
                                                    )}

                                                    {b === 'siga' && (
                                                        <>
                                                            <Campo
                                                                label="Empresas"
                                                                error={
                                                                    e[
                                                                        'siga.empresas'
                                                                    ]
                                                                }
                                                            >
                                                                <Casillas
                                                                    opciones={
                                                                        empresasSiga
                                                                    }
                                                                    elegidos={
                                                                        data
                                                                            .siga
                                                                            .empresas
                                                                    }
                                                                    onCambiar={(
                                                                        v,
                                                                    ) =>
                                                                        setData(
                                                                            'siga',
                                                                            {
                                                                                ...data.siga,
                                                                                empresas:
                                                                                    v,
                                                                            },
                                                                        )
                                                                    }
                                                                />
                                                            </Campo>
                                                            <div className="space-y-2">
                                                                <Label className="text-xs">
                                                                    Módulos y
                                                                    nivel de
                                                                    permiso
                                                                </Label>
                                                                {data.siga.accesos.map(
                                                                    (
                                                                        acceso,
                                                                        i,
                                                                    ) => (
                                                                        <div
                                                                            key={
                                                                                i
                                                                            }
                                                                            className="grid grid-cols-[1fr_9rem_auto] items-start gap-2"
                                                                        >
                                                                            <div>
                                                                                <Selector
                                                                                    valor={
                                                                                        acceso.modulo_siga_id
                                                                                    }
                                                                                    onCambiar={(
                                                                                        v,
                                                                                    ) =>
                                                                                        setData(
                                                                                            'siga',
                                                                                            {
                                                                                                ...data.siga,
                                                                                                accesos:
                                                                                                    data.siga.accesos.map(
                                                                                                        (
                                                                                                            a,
                                                                                                            j,
                                                                                                        ) =>
                                                                                                            j ===
                                                                                                            i
                                                                                                                ? {
                                                                                                                      ...a,
                                                                                                                      modulo_siga_id:
                                                                                                                          v,
                                                                                                                  }
                                                                                                                : a,
                                                                                                    ),
                                                                                            },
                                                                                        )
                                                                                    }
                                                                                    placeholder="Módulo"
                                                                                    opciones={modulosSiga.map(
                                                                                        (
                                                                                            m,
                                                                                        ) => ({
                                                                                            value: String(
                                                                                                m.id,
                                                                                            ),
                                                                                            label: m.nombre,
                                                                                        }),
                                                                                    )}
                                                                                />
                                                                                <InputError
                                                                                    message={
                                                                                        e[
                                                                                            `siga.accesos.${i}.modulo_siga_id`
                                                                                        ]
                                                                                    }
                                                                                />
                                                                            </div>
                                                                            <Selector
                                                                                valor={
                                                                                    acceso.permiso
                                                                                }
                                                                                onCambiar={(
                                                                                    v,
                                                                                ) =>
                                                                                    setData(
                                                                                        'siga',
                                                                                        {
                                                                                            ...data.siga,
                                                                                            accesos:
                                                                                                data.siga.accesos.map(
                                                                                                    (
                                                                                                        a,
                                                                                                        j,
                                                                                                    ) =>
                                                                                                        j ===
                                                                                                        i
                                                                                                            ? {
                                                                                                                  ...a,
                                                                                                                  permiso:
                                                                                                                      v,
                                                                                                              }
                                                                                                            : a,
                                                                                                ),
                                                                                        },
                                                                                    )
                                                                                }
                                                                                placeholder="Permiso"
                                                                                opciones={
                                                                                    opciones.permisosSiga
                                                                                }
                                                                            />
                                                                            <Button
                                                                                type="button"
                                                                                variant="ghost"
                                                                                size="icon"
                                                                                disabled={
                                                                                    data
                                                                                        .siga
                                                                                        .accesos
                                                                                        .length ===
                                                                                    1
                                                                                }
                                                                                onClick={() =>
                                                                                    setData(
                                                                                        'siga',
                                                                                        {
                                                                                            ...data.siga,
                                                                                            accesos:
                                                                                                data.siga.accesos.filter(
                                                                                                    (
                                                                                                        _,
                                                                                                        j,
                                                                                                    ) =>
                                                                                                        j !==
                                                                                                        i,
                                                                                                ),
                                                                                        },
                                                                                    )
                                                                                }
                                                                                aria-label="Quitar módulo"
                                                                            >
                                                                                <Trash2 className="size-4" />
                                                                            </Button>
                                                                        </div>
                                                                    ),
                                                                )}
                                                                <Button
                                                                    type="button"
                                                                    variant="outline"
                                                                    size="sm"
                                                                    onClick={() =>
                                                                        setData(
                                                                            'siga',
                                                                            {
                                                                                ...data.siga,
                                                                                accesos:
                                                                                    [
                                                                                        ...data
                                                                                            .siga
                                                                                            .accesos,
                                                                                        {
                                                                                            modulo_siga_id:
                                                                                                '',
                                                                                            permiso:
                                                                                                'lectura',
                                                                                        },
                                                                                    ],
                                                                            },
                                                                        )
                                                                    }
                                                                >
                                                                    <Plus className="mr-1.5 size-4" />{' '}
                                                                    Agregar
                                                                    módulo
                                                                </Button>
                                                                <InputError
                                                                    message={
                                                                        e[
                                                                            'siga.accesos'
                                                                        ]
                                                                    }
                                                                />
                                                            </div>
                                                        </>
                                                    )}

                                                    {b === 'sap' && (
                                                        <>
                                                            <Campo
                                                                label="Sociedades"
                                                                error={
                                                                    e[
                                                                        'sap.empresas'
                                                                    ]
                                                                }
                                                            >
                                                                {empresasSap.length ? (
                                                                    <Casillas
                                                                        opciones={
                                                                            empresasSap
                                                                        }
                                                                        elegidos={
                                                                            data
                                                                                .sap
                                                                                .empresas
                                                                        }
                                                                        onCambiar={(
                                                                            v,
                                                                        ) =>
                                                                            setData(
                                                                                'sap',
                                                                                {
                                                                                    ...data.sap,
                                                                                    empresas:
                                                                                        v,
                                                                                },
                                                                            )
                                                                        }
                                                                    />
                                                                ) : (
                                                                    <p className="text-xs text-muted-foreground">
                                                                        Ninguna
                                                                        empresa
                                                                        está
                                                                        marcada
                                                                        como
                                                                        disponible
                                                                        en SAP.
                                                                    </p>
                                                                )}
                                                            </Campo>
                                                            <Campo
                                                                label="Modo de acceso"
                                                                error={
                                                                    e[
                                                                        'sap.modo'
                                                                    ]
                                                                }
                                                            >
                                                                <Casillas
                                                                    opciones={
                                                                        opciones.modosSap
                                                                    }
                                                                    elegidos={[
                                                                        data.sap
                                                                            .modo,
                                                                    ]}
                                                                    onCambiar={(
                                                                        v,
                                                                    ) =>
                                                                        setData(
                                                                            'sap',
                                                                            {
                                                                                ...data.sap,
                                                                                modo:
                                                                                    v[
                                                                                        v.length -
                                                                                            1
                                                                                    ] ??
                                                                                    'lectura',
                                                                            },
                                                                        )
                                                                    }
                                                                />
                                                            </Campo>
                                                        </>
                                                    )}

                                                    {b === 'ia' && (
                                                        <Campo
                                                            label="Herramientas"
                                                            error={e.ia}
                                                        >
                                                            <Casillas
                                                                opciones={
                                                                    opciones.herramientasIa
                                                                }
                                                                elegidos={opciones.herramientasIa
                                                                    .filter(
                                                                        (o) =>
                                                                            data
                                                                                .ia[
                                                                                o
                                                                                    .value
                                                                            ],
                                                                    )
                                                                    .map(
                                                                        (o) =>
                                                                            o.value,
                                                                    )}
                                                                onCambiar={(
                                                                    v,
                                                                ) =>
                                                                    setData(
                                                                        'ia',
                                                                        {
                                                                            ...data.ia,
                                                                            ...Object.fromEntries(
                                                                                opciones.herramientasIa.map(
                                                                                    (
                                                                                        o,
                                                                                    ) => [
                                                                                        o.value,
                                                                                        v.includes(
                                                                                            o.value,
                                                                                        ),
                                                                                    ],
                                                                                ),
                                                                            ),
                                                                        },
                                                                    )
                                                                }
                                                            />
                                                        </Campo>
                                                    )}

                                                    {b === 'equipo' && (
                                                        <>
                                                            <Campo
                                                                label="Equipos"
                                                                error={e.equipo}
                                                            >
                                                                <Casillas
                                                                    opciones={
                                                                        opciones.equipos
                                                                    }
                                                                    elegidos={opciones.equipos
                                                                        .filter(
                                                                            (
                                                                                o,
                                                                            ) =>
                                                                                data
                                                                                    .equipo[
                                                                                    o
                                                                                        .value
                                                                                ],
                                                                        )
                                                                        .map(
                                                                            (
                                                                                o,
                                                                            ) =>
                                                                                o.value,
                                                                        )}
                                                                    onCambiar={(
                                                                        v,
                                                                    ) =>
                                                                        setData(
                                                                            'equipo',
                                                                            {
                                                                                ...data.equipo,
                                                                                ...Object.fromEntries(
                                                                                    opciones.equipos.map(
                                                                                        (
                                                                                            o,
                                                                                        ) => [
                                                                                            o.value,
                                                                                            v.includes(
                                                                                                o.value,
                                                                                            ),
                                                                                        ],
                                                                                    ),
                                                                                ),
                                                                            },
                                                                        )
                                                                    }
                                                                />
                                                            </Campo>
                                                            <Campo
                                                                label="Telefonía móvil"
                                                                className="sm:max-w-xs"
                                                            >
                                                                <Selector
                                                                    valor={String(
                                                                        data
                                                                            .equipo
                                                                            .telefonia,
                                                                    )}
                                                                    onCambiar={(
                                                                        v,
                                                                    ) =>
                                                                        setData(
                                                                            'equipo',
                                                                            {
                                                                                ...data.equipo,
                                                                                telefonia:
                                                                                    v ||
                                                                                    'ninguna',
                                                                            },
                                                                        )
                                                                    }
                                                                    placeholder="Telefonía"
                                                                    opciones={
                                                                        opciones.telefonia
                                                                    }
                                                                />
                                                            </Campo>
                                                        </>
                                                    )}

                                                    <Campo label="Detalle (opcional)">
                                                        <Textarea
                                                            rows={2}
                                                            maxLength={2000}
                                                            value={String(
                                                                (
                                                                    data[b] as {
                                                                        detalle: string;
                                                                    }
                                                                ).detalle ?? '',
                                                            )}
                                                            onChange={(ev) =>
                                                                setData(b, {
                                                                    ...(data[
                                                                        b
                                                                    ] as object),
                                                                    detalle:
                                                                        ev
                                                                            .target
                                                                            .value,
                                                                } as never)
                                                            }
                                                            placeholder="Algo que TI deba saber"
                                                        />
                                                    </Campo>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </Seccion>

                        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                            <Button variant="ghost" asChild>
                                <Link href={solicitudes.index()}>Cancelar</Link>
                            </Button>
                            <Button
                                type="submit"
                                size="lg"
                                disabled={processing || activos.length === 0}
                                className="shadow-sm"
                            >
                                {processing ? (
                                    <Spinner />
                                ) : (
                                    <Send className="mr-1.5 h-4 w-4" />
                                )}
                                Enviar solicitud
                            </Button>
                        </div>
                    </div>

                    <aside className="flex flex-col gap-4 lg:sticky lg:top-4">
                        <Card className="gap-0 py-0 shadow-xs">
                            <CardContent className="p-5">
                                <h2 className="text-sm font-semibold">
                                    ¿Cómo sigue?
                                </h2>
                                <ol className="mt-3 space-y-3">
                                    {[
                                        'La aprueba el jefe del área.',
                                        'Luego la aprueba el gerente.',
                                        'TI la atiende y te avisa cuando esté lista.',
                                    ].map((paso, i) => (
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
                                <p className="mt-4 text-xs text-muted-foreground">
                                    Recibirás un aviso en la campana y por
                                    correo en cada paso.
                                </p>
                            </CardContent>
                        </Card>
                    </aside>
                </form>
            </div>
        </>
    );
}

SolicitudesCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Solicitudes', href: solicitudes.index() },
        { title: 'Nueva', href: solicitudes.create() },
    ],
};
