// resources/js/pages/dashboard/components/EquiposPorEstado.tsx
// Tabla que se abre al hacer clic en una tarjeta del inventario global (Asignados, Disponibles…).
import { useEffect, useRef, useState } from 'react';
import { Link, router } from '@inertiajs/react';
import {
    ChevronLeft,
    ChevronRight,
    ExternalLink,
    Search,
    X,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import {
    formatDateShort,
    getEstadoColor,
    getEstadoLabel,
    getTipoIcon,
} from '../helpers';
import type { DetalleEstado } from '../types';

/** Recarga solo la tabla, sin tocar el resto del dashboard. */
export function abrirEstado(
    estado: string | null,
    extra: Record<string, string | number> = {},
) {
    router.get(dashboard().url, estado ? { estado, ...extra } : {}, {
        only: ['detalleEstado'],
        preserveState: true,
        preserveScroll: true,
        replace: true,
    });
}

export function EquiposPorEstado({ detalle }: { detalle: DetalleEstado }) {
    const { estado, equipos } = detalle;
    const [busqueda, setBusqueda] = useState(detalle.busqueda);
    const primeraVez = useRef(true);
    const conUsuario = estado === 'ASIGNADO' || estado === 'RESERVADO';

    // Busca al dejar de escribir
    useEffect(() => {
        if (primeraVez.current) {
            primeraVez.current = false;
            return;
        }
        const espera = setTimeout(
            () => abrirEstado(estado, busqueda ? { buscar: busqueda } : {}),
            300,
        );
        return () => clearTimeout(espera);
    }, [busqueda, estado]);

    const irAPagina = (pagina: number) =>
        abrirEstado(estado, {
            pagina,
            ...(busqueda ? { buscar: busqueda } : {}),
        });

    return (
        <Card className="scroll-mt-4 shadow-sm" id="equipos-por-estado">
            <CardHeader className="flex flex-col gap-3 space-y-0 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <CardTitle className="text-base">Equipos</CardTitle>
                    <Badge
                        variant="outline"
                        className={cn('font-medium', getEstadoColor(estado))}
                    >
                        {getEstadoLabel(estado)}
                    </Badge>
                    <span className="text-sm text-muted-foreground tabular-nums">
                        {equipos.total} en total
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="relative w-full sm:w-72">
                        <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            placeholder="Etiqueta, serie, modelo o usuario…"
                            className="h-9 pl-8"
                        />
                    </div>
                    <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="hidden h-9 shrink-0 sm:inline-flex"
                    >
                        <Link
                            href={inventario.equipos.index({
                                query: { estado },
                            })}
                        >
                            <ExternalLink className="mr-1.5 size-3.5" /> Abrir
                            en inventario
                        </Link>
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="size-9 shrink-0"
                        onClick={() => abrirEstado(null)}
                        aria-label="Cerrar la tabla"
                    >
                        <X className="size-4" />
                    </Button>
                </div>
            </CardHeader>

            <CardContent className="p-0">
                {equipos.data.length === 0 ? (
                    <p className="p-10 text-center text-sm text-muted-foreground">
                        {detalle.busqueda
                            ? 'Ningún equipo coincide con la búsqueda.'
                            : 'No hay equipos en este estado.'}
                    </p>
                ) : (
                    <>
                        {/* Escritorio: tabla */}
                        <div className="hidden md:block">
                            <Table>
                                <TableHeader>
                                    <TableRow className="hover:bg-transparent">
                                        <TableHead className="pl-6">
                                            Equipo
                                        </TableHead>
                                        <TableHead>Modelo</TableHead>
                                        <TableHead>N° de serie</TableHead>
                                        {conUsuario && (
                                            <TableHead>Usuario</TableHead>
                                        )}
                                        {conUsuario && (
                                            <TableHead>Desde</TableHead>
                                        )}
                                        <TableHead>Sede</TableHead>
                                        <TableHead className="w-10" />
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {equipos.data.map((e) => {
                                        const Icono = getTipoIcon(e.tipo ?? '');
                                        return (
                                            <TableRow
                                                key={e.id}
                                                className="cursor-pointer"
                                                onClick={() =>
                                                    router.visit(
                                                        `/dashboard/equipos/${e.etiqueta}`,
                                                    )
                                                }
                                            >
                                                <TableCell className="pl-6">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted">
                                                            <Icono className="size-4 text-muted-foreground" />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="font-mono text-sm font-medium">
                                                                {e.etiqueta}
                                                            </p>
                                                            <p className="text-xs text-muted-foreground">
                                                                {e.tipo ??
                                                                    'Sin tipo'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <p className="text-sm">
                                                        {e.modelo ?? '—'}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {e.fabricante ?? ''}
                                                    </p>
                                                </TableCell>
                                                <TableCell className="font-mono text-xs">
                                                    {e.numero_serie ?? '—'}
                                                </TableCell>
                                                {conUsuario && (
                                                    <TableCell className="text-sm">
                                                        {e.usuario ?? (
                                                            <span className="text-muted-foreground">
                                                                Sin persona
                                                            </span>
                                                        )}
                                                    </TableCell>
                                                )}
                                                {conUsuario && (
                                                    <TableCell className="text-xs text-muted-foreground">
                                                        {e.asignado_desde
                                                            ? formatDateShort(
                                                                  e.asignado_desde,
                                                              )
                                                            : '—'}
                                                    </TableCell>
                                                )}
                                                <TableCell className="text-sm">
                                                    {e.sede ?? '—'}
                                                </TableCell>
                                                <TableCell>
                                                    <ChevronRight className="size-4 text-muted-foreground" />
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                        </div>

                        {/* Celular: lista */}
                        <div className="divide-y md:hidden">
                            {equipos.data.map((e) => (
                                <Link
                                    key={e.id}
                                    href={`/dashboard/equipos/${e.etiqueta}`}
                                    className="flex items-center gap-3 px-4 py-3"
                                >
                                    <div className="min-w-0 flex-1">
                                        <p className="font-mono text-sm font-medium">
                                            {e.etiqueta}
                                        </p>
                                        <p className="truncate text-xs text-muted-foreground">
                                            {[e.tipo, e.modelo]
                                                .filter(Boolean)
                                                .join(' · ')}
                                            {conUsuario && e.usuario
                                                ? ` · ${e.usuario}`
                                                : ''}
                                        </p>
                                    </div>
                                    <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                                </Link>
                            ))}
                        </div>
                    </>
                )}

                {equipos.last_page > 1 && (
                    <div className="flex items-center justify-between border-t px-6 py-3 text-sm">
                        <span className="text-muted-foreground tabular-nums">
                            {equipos.from}–{equipos.to} de {equipos.total}
                        </span>
                        <div className="flex items-center gap-1">
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={equipos.current_page <= 1}
                                onClick={() =>
                                    irAPagina(equipos.current_page - 1)
                                }
                            >
                                <ChevronLeft className="size-4" /> Anterior
                            </Button>
                            <span className="px-2 text-muted-foreground tabular-nums">
                                {equipos.current_page} / {equipos.last_page}
                            </span>
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={
                                    equipos.current_page >= equipos.last_page
                                }
                                onClick={() =>
                                    irAPagina(equipos.current_page + 1)
                                }
                            >
                                Siguiente <ChevronRight className="size-4" />
                            </Button>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
