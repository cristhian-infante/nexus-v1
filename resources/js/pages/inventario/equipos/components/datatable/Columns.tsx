import type { ColumnDef } from '@tanstack/react-table';
import { Badge } from '@/components/ui/badge';
import DataTableColumnHeader from '@/components/ui/DataTable/DataTableColumnHeader';
import ActionMenu from './ActionMenu';
import { Equipo } from '../../types';
import { Link } from '@inertiajs/react';

const ESTADO_VARIANT: Record<string, string> = {
    DISPONIBLE: 'bg-emerald-100 text-emerald-700',
    ASIGNADO: 'bg-blue-100 text-blue-700',
    RESERVADO: 'bg-amber-100 text-amber-700',
    INOPERATIVO: 'bg-red-100 text-red-700',
    EN_MANTENIMIENTO: 'bg-purple-100 text-purple-700',
    EN_REPARACION: 'bg-orange-100 text-orange-700',
    INACTIVO: 'bg-gray-100 text-gray-600',
};

export const columns: ColumnDef<Equipo>[] = [
    {
        accessorKey: 'etiqueta',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Etiqueta" />,
        cell: ({ row }) =>
            <Link href={`/inventario/equipos/${row.original.etiqueta}`} className="font-medium">{row.original.etiqueta}</Link>,
    },
    {
        id: 'tipo',
        accessorFn: (row) => row.tipo_activo?.nombre ?? '-',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Tipo" />,
    },
    {
        id: 'fabricante',
        accessorFn: (row) => row.fabricante?.nombre ?? '-',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Fabricante" />,
    },
    {
        id: 'modelo',
        accessorFn: (row) => row.modelo?.nombre ?? '-',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Modelo" />,
    },
    {
        accessorKey: 'numero_serie',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Serie" />,
        cell: ({ row }) => row.original.numero_serie ?? '-',
        meta: { hideOnMobile: true },
    },
    {
        accessorKey: 'usuario_asignado',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Usuario Asignado" />,
        cell: ({ row }) => {
            const persona = row.original.asignacion_actual?.persona;
            return persona ? `${persona.nombres} ${persona.apellidos}` : '-';
        },
    },
    {
        accessorKey: 'estado',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
        cell: ({ row }) => (
            <Badge className={ESTADO_VARIANT[row.original.estado] ?? 'bg-gray-100 text-gray-600'} variant="outline">
                {row.original.estado}
            </Badge>
        ),
    },
    {
        id: 'sede',
        accessorFn: (row) => row.sede?.nombre ?? '-',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Sede" />,
    },
    {
        accessorKey: 'created_at',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Creado" />,
        cell: ({ row }) => (
            <div className="text-xs text-muted-foreground">
                <div>@{row.original.creador?.name ?? 'Sistema'}</div>
                <div>{new Date(row.original.created_at).toLocaleString('es-PE')}</div>
            </div>
        ),
        meta: { hideOnMobile: true },
    },
    {
        accessorKey: 'updated_at',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Actualizado" />,
        cell: ({ row }) => (
            <div className="text-xs text-muted-foreground">
                <div>@{row.original.actualizador?.name ?? 'Sistema'}</div>
                <div>{new Date(row.original.updated_at).toLocaleString('es-PE')}</div>
            </div>
        ),
        meta: { hideOnMobile: true },
    },
    {
        id: 'actions',
        header: '',
        cell: ({ row }) => (
            <ActionMenu
                equipo={row.original}
            />
        ),
    },
];