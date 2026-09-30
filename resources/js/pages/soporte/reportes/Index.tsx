// resources/js/pages/soporte/reportes/Index.tsx
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import {
    AlarmClock,
    CircleCheckBig,
    ClipboardList,
    Download,
    Inbox,
    type LucideIcon,
    MessageSquareReply,
    RotateCcw,
    Timer,
    UserX,
} from 'lucide-react';
import { dashboard } from '@/routes';
import reportes from '@/routes/soporte/reportes';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { AvatarPersona } from '../tickets/components/badges';
import { duracion } from '../tickets/components/PlazoBadge';
import {
    BarraPorcentaje,
    BarrasHorizontales,
    SerieTickets,
} from './components/graficos';

type Kpis = {
    creados: number;
    resueltos: number;
    abiertos: number;
    vencidos: number;
    sin_asignar: number;
    cumplimiento_resolucion: number | null;
    cumplimiento_respuesta: number | null;
    prom_primera_respuesta_min: number | null;
    prom_resolucion_min: number | null;
    reabiertos: number;
    cerrados_silencio: number;
};

type Props = {
    periodo: { desde: string; hasta: string };
    kpis: Kpis;
    serie: {
        agrupacion: 'dia' | 'semana';
        puntos: { fecha: string; creados: number; resueltos: number }[];
    };
    porCategoria: { nombre: string; total: number }[];
    porPrioridad: { prioridad: string; nombre: string; total: number }[];
    porZona: { nombre: string; total: number }[];
    porTecnico: {
        id: number;
        nombre: string;
        asignados: number;
        resueltos: number;
        abiertos: number;
        cumplimiento: number | null;
        prom_resolucion_min: number | null;
    }[];
    solicitudes: {
        creadas: number;
        completadas: number;
        rechazadas: number;
        por_aprobar: number;
        por_atender: number;
        prom_aprobacion_min: number | null;
        prom_atencion_min: number | null;
        porBloque: { nombre: string; total: number }[];
    };
    filtros: { desde: string; hasta: string; grupo: string | null };
    grupos: { value: string; label: string }[];
};

const TODOS = 'todos';
const minutos = (m: number | null) => (m === null ? '—' : duracion(m * 60));

function Tile({
    titulo,
    valor,
    detalle,
    icono: Icono,
    tono = 'neutro',
}: {
    titulo: string;
    valor: string | number;
    detalle?: string;
    icono: LucideIcon;
    tono?: 'neutro' | 'bien' | 'alerta' | 'mal';
}) {
    return (
        <div className="rounded-xl border bg-card p-4 shadow-xs">
            <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-muted-foreground">
                    {titulo}
                </p>
                <Icono
                    className={cn(
                        'size-4',
                        tono === 'neutro' && 'text-muted-foreground',
                        tono === 'bien' && 'text-emerald-600',
                        tono === 'alerta' && 'text-amber-600',
                        tono === 'mal' && 'text-red-600',
                    )}
                />
            </div>
            <p className="mt-2 text-2xl leading-none font-bold tracking-tight tabular-nums">
                {valor}
            </p>
            {detalle && (
                <p className="mt-1.5 text-xs text-muted-foreground">
                    {detalle}
                </p>
            )}
        </div>
    );
}

const tonoPorcentaje = (v: number | null) =>
    v === null ? 'neutro' : v >= 90 ? 'bien' : v >= 70 ? 'alerta' : 'mal';

/** Rangos rápidos (fechas locales en formato YYYY-MM-DD). */
function rango(clave: string): { desde: string; hasta: string } {
    const hoy = new Date();
    const iso = (d: Date) =>
        `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const hace = (dias: number) =>
        new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - dias);

    switch (clave) {
        case '7':
            return { desde: iso(hace(6)), hasta: iso(hoy) };
        case '90':
            return { desde: iso(hace(89)), hasta: iso(hoy) };
        case 'mes':
            return {
                desde: iso(new Date(hoy.getFullYear(), hoy.getMonth(), 1)),
                hasta: iso(hoy),
            };
        case 'mes_anterior':
            return {
                desde: iso(new Date(hoy.getFullYear(), hoy.getMonth() - 1, 1)),
                hasta: iso(new Date(hoy.getFullYear(), hoy.getMonth(), 0)),
            };
        default:
            return { desde: iso(hace(29)), hasta: iso(hoy) };
    }
}

export default function ReportesIndex({
    kpis,
    serie,
    porCategoria,
    porPrioridad,
    porZona,
    porTecnico,
    solicitudes,
    filtros,
    grupos,
}: Props) {
    const [desde, setDesde] = useState(filtros.desde);
    const [hasta, setHasta] = useState(filtros.hasta);

    const aplicar = (
        cambios: Partial<{
            desde: string;
            hasta: string;
            grupo: string | null;
        }>,
    ) => {
        const query = { desde, hasta, grupo: filtros.grupo, ...cambios };
        if (cambios.desde) setDesde(cambios.desde);
        if (cambios.hasta) setHasta(cambios.hasta);
        router.get(
            reportes.index().url,
            Object.fromEntries(Object.entries(query).filter(([, v]) => v)),
            { preserveScroll: true, preserveState: true },
        );
    };

    const urlExcel = reportes.excel({
        query: Object.fromEntries(
            Object.entries(filtros).filter(([, v]) => v),
        ) as Record<string, string>,
    }).url;
    const maxResueltos = Math.max(1, ...porTecnico.map((t) => t.resueltos));

    return (
        <>
            <Head title="Reportes de mesa de ayuda" />
            <div className="flex h-full flex-1 flex-col gap-5 overflow-x-auto rounded-xl p-4 md:p-6">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                            Mesa de ayuda
                        </p>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Reportes
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Cuánto se pide, cuánto se resuelve y si se atiende a
                            tiempo.
                        </p>
                    </div>
                    <Button asChild variant="outline">
                        <a href={urlExcel}>
                            <Download className="mr-1.5 h-4 w-4" /> Exportar a
                            Excel
                        </a>
                    </Button>
                </div>

                {/* Filtros: una sola fila sobre los gráficos */}
                <div className="flex flex-wrap items-center gap-2 rounded-xl border bg-card p-3 shadow-xs">
                    <div className="flex flex-wrap gap-1">
                        {[
                            ['7', '7 días'],
                            ['30', '30 días'],
                            ['90', '90 días'],
                            ['mes', 'Este mes'],
                            ['mes_anterior', 'Mes anterior'],
                        ].map(([clave, texto]) => {
                            const r = rango(clave);
                            const activo =
                                r.desde === filtros.desde &&
                                r.hasta === filtros.hasta;
                            return (
                                <Button
                                    key={clave}
                                    size="sm"
                                    variant={activo ? 'default' : 'ghost'}
                                    onClick={() => aplicar(r)}
                                >
                                    {texto}
                                </Button>
                            );
                        })}
                    </div>
                    <div className="flex items-center gap-1.5 text-sm">
                        <Input
                            type="date"
                            value={desde}
                            max={hasta}
                            onChange={(e) => setDesde(e.target.value)}
                            onBlur={() =>
                                desde !== filtros.desde && aplicar({ desde })
                            }
                            className="h-8 w-36"
                            aria-label="Desde"
                        />
                        <span className="text-muted-foreground">a</span>
                        <Input
                            type="date"
                            value={hasta}
                            min={desde}
                            onChange={(e) => setHasta(e.target.value)}
                            onBlur={() =>
                                hasta !== filtros.hasta && aplicar({ hasta })
                            }
                            className="h-8 w-36"
                            aria-label="Hasta"
                        />
                    </div>
                    <Select
                        value={filtros.grupo ?? TODOS}
                        onValueChange={(v) =>
                            aplicar({ grupo: v === TODOS ? null : v })
                        }
                    >
                        <SelectTrigger className="h-8 w-44">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value={TODOS}>
                                Soporte y apps
                            </SelectItem>
                            {grupos.map((g) => (
                                <SelectItem key={g.value} value={g.value}>
                                    {g.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Indicadores */}
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-8">
                    <Tile titulo="Creados" valor={kpis.creados} icono={Inbox} />
                    <Tile
                        titulo="Resueltos"
                        valor={kpis.resueltos}
                        icono={CircleCheckBig}
                    />
                    <Tile
                        titulo="Resueltos a tiempo"
                        valor={
                            kpis.cumplimiento_resolucion === null
                                ? '—'
                                : `${kpis.cumplimiento_resolucion} %`
                        }
                        icono={Timer}
                        tono={tonoPorcentaje(kpis.cumplimiento_resolucion)}
                    />
                    <Tile
                        titulo="Primera respuesta"
                        valor={minutos(kpis.prom_primera_respuesta_min)}
                        detalle={
                            kpis.cumplimiento_respuesta === null
                                ? 'promedio'
                                : `promedio · ${kpis.cumplimiento_respuesta} % a tiempo`
                        }
                        icono={MessageSquareReply}
                    />
                    <Tile
                        titulo="Resolución promedio"
                        valor={minutos(kpis.prom_resolucion_min)}
                        detalle="sin tiempo en pausa"
                        icono={Timer}
                    />
                    <Tile
                        titulo="En atención hoy"
                        valor={kpis.abiertos}
                        detalle={`${kpis.sin_asignar} sin asignar`}
                        icono={ClipboardList}
                        tono={kpis.sin_asignar ? 'alerta' : 'neutro'}
                    />
                    <Tile
                        titulo="Vencidos hoy"
                        valor={kpis.vencidos}
                        icono={AlarmClock}
                        tono={kpis.vencidos ? 'mal' : 'bien'}
                    />
                    <Tile
                        titulo="Reabiertos"
                        valor={kpis.reabiertos}
                        detalle={`${kpis.cerrados_silencio} cerrados sin confirmar`}
                        icono={RotateCcw}
                        tono={kpis.reabiertos ? 'alerta' : 'neutro'}
                    />
                </div>

                <Card className="gap-0 py-0 shadow-xs">
                    <CardHeader className="border-b bg-muted/30 px-4 py-2.5">
                        <CardTitle className="text-sm font-semibold">
                            Tickets creados y resueltos
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4">
                        <SerieTickets
                            puntos={serie.puntos}
                            agrupacion={serie.agrupacion}
                        />
                    </CardContent>
                </Card>

                <div className="grid gap-5 lg:grid-cols-3">
                    {[
                        { titulo: 'Por categoría', datos: porCategoria },
                        { titulo: 'Por zona', datos: porZona },
                        { titulo: 'Por prioridad', datos: porPrioridad },
                    ].map(({ titulo, datos }) => (
                        <Card key={titulo} className="gap-0 py-0 shadow-xs">
                            <CardHeader className="border-b bg-muted/30 px-4 py-2.5">
                                <CardTitle className="text-sm font-semibold">
                                    {titulo}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-4">
                                <BarrasHorizontales datos={datos} />
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Técnicos */}
                <Card className="gap-0 overflow-hidden py-0 shadow-xs">
                    <CardHeader className="border-b bg-muted/30 px-4 py-2.5">
                        <CardTitle className="text-sm font-semibold">
                            Carga y desempeño por técnico
                        </CardTitle>
                    </CardHeader>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Técnico</TableHead>
                                <TableHead className="text-right">
                                    Asignados
                                </TableHead>
                                <TableHead>Resueltos</TableHead>
                                <TableHead className="text-right">
                                    En atención hoy
                                </TableHead>
                                <TableHead>A tiempo</TableHead>
                                <TableHead className="text-right">
                                    Resolución promedio
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {porTecnico.length === 0 && (
                                <TableRow>
                                    <TableCell
                                        colSpan={6}
                                        className="py-6 text-center text-sm text-muted-foreground"
                                    >
                                        Sin técnicos con tickets en el período
                                    </TableCell>
                                </TableRow>
                            )}
                            {porTecnico.map((t) => (
                                <TableRow key={t.id}>
                                    <TableCell>
                                        <span className="flex items-center gap-2">
                                            <AvatarPersona
                                                nombre={t.nombre}
                                                tono="ti"
                                                className="size-7"
                                            />
                                            <span className="truncate text-sm font-medium">
                                                {t.nombre}
                                            </span>
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right tabular-nums">
                                        {t.asignados}
                                    </TableCell>
                                    <TableCell>
                                        <span className="flex items-center gap-2">
                                            <span
                                                className="h-2 rounded-r-[4px] bg-[#2a78d6] dark:bg-[#3987e5]"
                                                style={{
                                                    width: `${Math.max(2, (t.resueltos / maxResueltos) * 80)}px`,
                                                }}
                                            />
                                            <span className="text-xs font-medium tabular-nums">
                                                {t.resueltos}
                                            </span>
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right tabular-nums">
                                        {t.abiertos}
                                    </TableCell>
                                    <TableCell>
                                        <BarraPorcentaje
                                            valor={t.cumplimiento}
                                        />
                                    </TableCell>
                                    <TableCell className="text-right text-sm tabular-nums">
                                        {minutos(t.prom_resolucion_min)}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Card>

                {/* Solicitudes */}
                <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                        <Tile
                            titulo="Solicitudes creadas"
                            valor={solicitudes.creadas}
                            icono={Inbox}
                        />
                        <Tile
                            titulo="Completadas"
                            valor={solicitudes.completadas}
                            icono={CircleCheckBig}
                        />
                        <Tile
                            titulo="Rechazadas"
                            valor={solicitudes.rechazadas}
                            icono={UserX}
                        />
                        <Tile
                            titulo="Esperan aprobación hoy"
                            valor={solicitudes.por_aprobar}
                            icono={ClipboardList}
                            tono={solicitudes.por_aprobar ? 'alerta' : 'neutro'}
                        />
                        <Tile
                            titulo="Aprobación promedio"
                            valor={minutos(solicitudes.prom_aprobacion_min)}
                            detalle="del envío a la aprobación final"
                            icono={Timer}
                        />
                        <Tile
                            titulo="Atención de TI promedio"
                            valor={minutos(solicitudes.prom_atencion_min)}
                            detalle={`${solicitudes.por_atender} por atender hoy`}
                            icono={Timer}
                        />
                    </div>
                    <Card className="gap-0 py-0 shadow-xs">
                        <CardHeader className="border-b bg-muted/30 px-4 py-2.5">
                            <CardTitle className="text-sm font-semibold">
                                Qué se pide en las solicitudes
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                            <BarrasHorizontales
                                datos={solicitudes.porBloque}
                                vacio="Sin solicitudes en el período"
                            />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

ReportesIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Mesa de ayuda', href: '#' },
        { title: 'Reportes', href: reportes.index() },
    ],
};
