// resources/js/pages/inventario/calidad-datos/index.tsx
// Datos del inventario por corregir: cada sección dice cuántos casos hay y enlaza a donde se corrigen.
import { Head, Link } from '@inertiajs/react';
import type { ColumnDef } from '@tanstack/react-table';
import {
    AlertTriangle,
    CheckCircle2,
    ChevronRight,
    FileWarning,
    Hash,
    KeyRound,
    Network,
    PackageSearch,
} from 'lucide-react';
import type { ReactNode } from 'react';
import DataTableWithPagination from '@/components/shared/DataTableWithPagination';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import licencias from '@/routes/licencias';
import software from '@/routes/software';
import type { PaginatedResponse } from '@/types/pagination';

interface SerieRepetida {
    serie: string;
    equipos: { id: number; etiqueta: string; estado: string }[];
}

interface LicenciaExcedida {
    id: number;
    nombre: string;
    tipo: string;
    instalaciones: number;
    puestos: number;
    exceso: number;
}

interface AsignacionSinActa {
    id: number;
    equipo: string | null;
    persona: string | null;
    fecha_asignacion: string | null;
    acta: 'PENDIENTE' | 'RECHAZADO' | null;
    codigo_acta: string | null;
}

interface SoftwareDuplicado {
    tipo: string;
    registros: { id: number; nombre: string; version: string | null }[];
}

interface Props {
    macs: number;
    series: SerieRepetida[];
    licencias: LicenciaExcedida[];
    sinActa: PaginatedResponse<AsignacionSinActa>;
    totalSinActa: number;
    software: SoftwareDuplicado[];
    search: string;
    diasParaFirmar: number;
}

const ESTADO_ACTA: Record<string, string> = {
    PENDIENTE: 'Acta pendiente de firma',
    RECHAZADO: 'Acta rechazada',
};

function Seccion({
    id,
    icono,
    titulo,
    descripcion,
    total,
    children,
}: {
    id: string;
    icono: ReactNode;
    titulo: string;
    descripcion: string;
    total: number;
    children: ReactNode;
}) {
    return (
        <Card id={id} className="scroll-mt-4 overflow-hidden">
            <div className="flex items-start gap-3 border-b px-4 py-3">
                <span className="mt-0.5 text-muted-foreground">{icono}</span>
                <div className="flex-1">
                    <h2 className="font-semibold">{titulo}</h2>
                    <p className="text-sm text-muted-foreground">
                        {descripcion}
                    </p>
                </div>
                <Badge
                    variant="outline"
                    className={
                        total > 0
                            ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                            : 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                    }
                >
                    {total > 0 ? `${total} por corregir` : 'Sin problemas'}
                </Badge>
            </div>
            {total === 0 ? (
                <p className="flex items-center gap-2 px-4 py-4 text-sm text-muted-foreground">
                    <CheckCircle2 className="size-4 text-emerald-500" />
                    No hay nada que corregir aquí.
                </p>
            ) : (
                <div className="overflow-x-auto">{children}</div>
            )}
        </Card>
    );
}

function Th({ children, alinear }: { children: ReactNode; alinear?: 'right' }) {
    return (
        <th
            className={`px-4 py-2 font-medium ${alinear === 'right' ? 'text-right' : 'text-left'}`}
        >
            {children}
        </th>
    );
}

const enlace = 'font-medium text-primary hover:underline';

function EstadoActa({ asignacion }: { asignacion: AsignacionSinActa }) {
    return (
        <span className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400">
            <AlertTriangle className="size-3.5 shrink-0" />
            {asignacion.acta
                ? `${ESTADO_ACTA[asignacion.acta] ?? asignacion.acta} · ${asignacion.codigo_acta}`
                : 'Sin acta'}
        </span>
    );
}

function EnlaceAsignacion({ asignacion }: { asignacion: AsignacionSinActa }) {
    return (
        <Link
            href={inventario.asignaciones.show(asignacion.id)}
            className={`font-mono ${enlace}`}
        >
            {asignacion.equipo ?? '—'}
        </Link>
    );
}

const columnasSinActa: ColumnDef<AsignacionSinActa>[] = [
    {
        accessorKey: 'equipo',
        header: 'Equipo',
        cell: ({ row }) => <EnlaceAsignacion asignacion={row.original} />,
    },
    {
        accessorKey: 'persona',
        header: 'Asignado a',
        cell: ({ row }) => row.original.persona ?? '—',
    },
    {
        accessorKey: 'fecha_asignacion',
        header: 'Desde',
        cell: ({ row }) => (
            <span className="tabular-nums">
                {row.original.fecha_asignacion ?? '—'}
            </span>
        ),
    },
    {
        accessorKey: 'acta',
        header: 'Acta',
        cell: ({ row }) => <EstadoActa asignacion={row.original} />,
    },
];

const tarjetaSinActa = (asignacion: AsignacionSinActa) => (
    <div className="space-y-1 rounded-lg border p-3 text-sm">
        <div className="flex items-center justify-between gap-2">
            <EnlaceAsignacion asignacion={asignacion} />
            <span className="text-xs text-muted-foreground tabular-nums">
                {asignacion.fecha_asignacion ?? '—'}
            </span>
        </div>
        <p>{asignacion.persona ?? '—'}</p>
        <EstadoActa asignacion={asignacion} />
    </div>
);

export default function CalidadDatos({
    macs,
    series,
    licencias: licenciasExcedidas,
    sinActa,
    totalSinActa,
    software: softwareDuplicado,
    search,
    diasParaFirmar,
}: Props) {
    usePermissionGuard();

    const resumen = [
        { id: 'macs', titulo: 'MAC', total: macs, icono: Network },
        {
            id: 'series',
            titulo: 'Series repetidas',
            total: series.length,
            icono: Hash,
        },
        {
            id: 'licencias',
            titulo: 'Licencias excedidas',
            total: licenciasExcedidas.length,
            icono: KeyRound,
        },
        {
            id: 'actas',
            titulo: 'Sin acta firmada',
            total: totalSinActa,
            icono: FileWarning,
        },
        {
            id: 'software',
            titulo: 'Software duplicado',
            total: softwareDuplicado.length,
            icono: PackageSearch,
        },
    ];

    return (
        <>
            <Head title="Calidad de datos" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold">Calidad de datos</h1>
                    <p className="text-muted-foreground">
                        Datos del inventario que están mal cargados. Cada caso
                        enlaza a la pantalla donde se corrige.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
                    {resumen.map(({ id, titulo, total, icono: Icono }) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            className="rounded-lg border bg-card p-3 transition-colors hover:bg-muted/50"
                        >
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Icono className="size-4" />
                                {titulo}
                            </div>
                            <p
                                className={`mt-1 text-2xl font-bold tabular-nums ${total > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}`}
                            >
                                {total}
                            </p>
                        </a>
                    ))}
                </div>

                <Seccion
                    id="macs"
                    icono={<Network className="size-5" />}
                    titulo="MAC incompletas o repetidas"
                    descripcion="Equipos con una MAC que no tiene 12 caracteres o que está en otro equipo."
                    total={macs}
                >
                    <Link
                        href={inventario.equipos.revisionMac()}
                        className="flex items-center justify-between px-4 py-3 text-sm hover:bg-muted/50"
                    >
                        <span>
                            <span className="font-semibold">{macs}</span>{' '}
                            {macs === 1 ? 'equipo' : 'equipos'} para revisar en
                            la revisión de MAC
                        </span>
                        <ChevronRight className="size-4" />
                    </Link>
                </Seccion>

                <Seccion
                    id="series"
                    icono={<Hash className="size-5" />}
                    titulo="Números de serie repetidos"
                    descripcion="El mismo número de serie en más de un equipo: uno de ellos está mal escrito o el equipo se registró dos veces."
                    total={series.length}
                >
                    <table className="w-full text-sm">
                        <thead className="bg-muted text-xs text-muted-foreground">
                            <tr>
                                <Th>N° de serie</Th>
                                <Th>Equipos</Th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {series.map((s) => (
                                <tr key={s.serie}>
                                    <td className="px-4 py-2 font-mono">
                                        {s.serie}
                                    </td>
                                    <td className="flex flex-wrap gap-x-4 gap-y-1 px-4 py-2">
                                        {s.equipos.map((e) => (
                                            <Link
                                                key={e.id}
                                                href={inventario.equipos.edit(
                                                    e.etiqueta,
                                                )}
                                                className={enlace}
                                            >
                                                {e.etiqueta}{' '}
                                                <span className="text-xs font-normal text-muted-foreground">
                                                    ({e.estado})
                                                </span>
                                            </Link>
                                        ))}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Seccion>

                <Seccion
                    id="licencias"
                    icono={<KeyRound className="size-5" />}
                    titulo="Licencias con más instalaciones que puestos"
                    descripcion="Software instalado en más equipos que los puestos que suman sus licencias activas: falta registrar licencias o sobran instalaciones."
                    total={licenciasExcedidas.length}
                >
                    <table className="w-full text-sm">
                        <thead className="bg-muted text-xs text-muted-foreground">
                            <tr>
                                <Th>Software</Th>
                                <Th alinear="right">Instalaciones</Th>
                                <Th alinear="right">Puestos</Th>
                                <Th alinear="right">Exceso</Th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {licenciasExcedidas.map((l) => (
                                <tr key={l.id}>
                                    <td className="px-4 py-2">
                                        <Link
                                            href={licencias.index({
                                                query: { search: l.nombre },
                                            })}
                                            className={enlace}
                                        >
                                            {l.nombre}
                                        </Link>
                                    </td>
                                    <td className="px-4 py-2 text-right tabular-nums">
                                        {l.instalaciones}
                                    </td>
                                    <td className="px-4 py-2 text-right tabular-nums">
                                        {l.puestos}
                                    </td>
                                    <td className="px-4 py-2 text-right font-semibold text-amber-700 tabular-nums dark:text-amber-400">
                                        +{l.exceso}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Seccion>

                <Seccion
                    id="actas"
                    icono={<FileWarning className="size-5" />}
                    titulo="Equipos asignados sin acta firmada"
                    descripcion={`Asignaciones vigentes de hace más de ${diasParaFirmar} días sin acta de entrega aprobada.`}
                    total={totalSinActa}
                >
                    <div className="p-4">
                        <DataTableWithPagination
                            columns={columnasSinActa}
                            pagination={sinActa}
                            search={search}
                            searchPlaceholder="Buscar por equipo, persona o DNI..."
                            emptyMessage="Ninguna asignación coincide con la búsqueda"
                            only={['sinActa']}
                            renderCard={tarjetaSinActa}
                        />
                    </div>
                </Seccion>

                <Seccion
                    id="software"
                    icono={<PackageSearch className="size-5" />}
                    titulo="Software registrado dos veces"
                    descripcion="El mismo software y versión escrito distinto (con o sin tildes, mayúsculas o espacios). Conviene dejar uno y pasar sus instalaciones."
                    total={softwareDuplicado.length}
                >
                    <table className="w-full text-sm">
                        <thead className="bg-muted text-xs text-muted-foreground">
                            <tr>
                                <Th>Registros duplicados</Th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {softwareDuplicado.map((grupo) => (
                                <tr
                                    key={grupo.registros
                                        .map((r) => r.id)
                                        .join('-')}
                                >
                                    <td className="flex flex-wrap gap-x-4 gap-y-1 px-4 py-2">
                                        {grupo.registros.map((r) => (
                                            <Link
                                                key={r.id}
                                                href={software.index(
                                                    { tipo: grupo.tipo },
                                                    {
                                                        query: {
                                                            search: r.nombre,
                                                        },
                                                    },
                                                )}
                                                className={enlace}
                                            >
                                                {r.nombre}{' '}
                                                <span className="text-xs font-normal text-muted-foreground">
                                                    #{r.id}
                                                </span>
                                            </Link>
                                        ))}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Seccion>
            </div>
        </>
    );
}

CalidadDatos.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Calidad de datos', href: inventario.calidadDatos() },
    ],
};
