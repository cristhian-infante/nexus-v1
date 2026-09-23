import type { ColumnDef } from '@tanstack/react-table';
import { Badge } from '@/components/ui/badge';
import ActionMenu from './ActionMenu';
import { Equipo } from '../../types';
import { Link } from '@inertiajs/react';
import { ESTADO_EQUIPO_VARIANT, labelEstadoEquipo } from '../constants/estado-equipo';

/**
 * Tabla de equipos: 6 columnas de dos líneas con lo que se consulta al revisar el inventario
 * (qué equipo es, quién lo tiene, dónde está y en qué estado). La auditoría (creado/actualizado)
 * se ve en el detalle del equipo.
 *
 * Sin orden por columna: la tabla está paginada en el servidor y ordenar en el cliente solo
 * reordenaba los 10 registros de la página. El orden fijo lo define EquipoService (por etiqueta).
 */

const Secundario = ({ children }: { children: React.ReactNode }) => (
    <div className="truncate text-xs text-muted-foreground">{children}</div>
);

export const columns: ColumnDef<Equipo>[] = [
    {
        id: 'equipo',
        header: 'Equipo',
        cell: ({ row }) => (
            <div className="min-w-[8rem]">
                <Link href={`/inventario/equipos/${row.original.etiqueta}`} className="font-medium hover:underline">
                    {row.original.etiqueta}
                </Link>
                <Secundario>{row.original.numero_serie ? `SN: ${row.original.numero_serie}` : 'Sin serie'}</Secundario>
            </div>
        ),
    },
    {
        id: 'descripcion',
        header: 'Descripción',
        cell: ({ row }) => {
            const { fabricante, modelo, tipo_activo } = row.original;
            const nombre = [fabricante?.nombre, modelo?.nombre].filter(Boolean).join(' ') || '-';
            return (
                <div className="max-w-[16rem]">
                    <div className="truncate font-medium" title={nombre}>{nombre}</div>
                    <Secundario>{tipo_activo?.nombre ?? 'Sin tipo'}</Secundario>
                </div>
            );
        },
    },
    {
        id: 'asignado',
        header: 'Asignado a',
        cell: ({ row }) => {
            const asignacion = row.original.asignacion_actual;
            const persona = asignacion?.persona;
            if (!persona) {
                return <span className="text-xs text-muted-foreground">Sin asignar</span>;
            }
            const nombre = `${persona.nombres} ${persona.apellidos}`;
            return (
                <div className="max-w-[14rem]">
                    <div className="truncate font-medium" title={nombre}>{nombre}</div>
                    {asignacion.fecha_asignacion && (
                        <Secundario>desde {new Date(asignacion.fecha_asignacion).toLocaleDateString('es-PE')}</Secundario>
                    )}
                </div>
            );
        },
    },
    {
        id: 'ubicacion',
        header: 'Ubicación',
        meta: { hideOnMobile: true },
        cell: ({ row }) => {
            const { sede, empresa } = row.original;
            return (
                <div className="max-w-[14rem]">
                    <div className="truncate font-medium">{sede?.nombre ?? 'Sin sede'}</div>
                    <div className="truncate text-xs text-muted-foreground" title={empresa?.razon_social}>
                        {empresa?.razon_social ?? 'Sin empresa'}
                    </div>
                </div>
            );
        },
    },
    {
        id: 'estado',
        header: 'Estado',
        cell: ({ row }) => (
            <Badge className={ESTADO_EQUIPO_VARIANT[row.original.estado] ?? 'bg-gray-100 text-gray-600'} variant="outline">
                {labelEstadoEquipo(row.original.estado)}
            </Badge>
        ),
    },
    {
        id: 'actions',
        header: '',
        cell: ({ row }) => <ActionMenu equipo={row.original} />,
    },
];
