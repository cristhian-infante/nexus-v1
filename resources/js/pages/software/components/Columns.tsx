// resources/js/pages/software/components/Columns.tsx
import { ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { ArrowUpDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Software } from '../types';
import Actions from './Actions';

const encabezado =
    (titulo: string): ColumnDef<Software>['header'] =>
    ({ column }) => (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
            {titulo}
            <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
    );

export const Auditoria = ({ usuario, fecha }: { usuario?: string; fecha?: string | null }) => (
    <div className="flex flex-col text-xs text-muted-foreground">
        <span>@{usuario || 'Sistema'}</span>
        {fecha && (
            <span className="mt-1">
                {new Date(fecha).toLocaleDateString('es-PE')} |{' '}
                {new Date(fecha).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}
            </span>
        )}
    </div>
);

export const Column = ({ onUpdate }: { onUpdate?: () => void }): ColumnDef<Software>[] => [
    {
        accessorKey: 'nombre',
        header: encabezado('Nombre'),
        cell: ({ row }) => (
            <div className="flex flex-col">
                <span className="font-medium">{row.original.nombre}</span>
                {row.original.nombre_mostrar && (
                    <span className="text-xs text-muted-foreground">{row.original.nombre_mostrar}</span>
                )}
            </div>
        ),
    },
    {
        accessorKey: 'version',
        header: encabezado('Versión'),
        cell: ({ row }) => row.original.version || '—',
    },
    {
        accessorKey: 'fabricante',
        header: encabezado('Fabricante'),
        cell: ({ row }) => row.original.fabricante || '—',
    },
    {
        accessorKey: 'arquitectura',
        header: 'Arquitectura',
        cell: ({ row }) => row.original.arquitectura || '—',
    },
    {
        accessorKey: 'requiere_licencia',
        header: 'Licencia',
        cell: ({ row }) =>
            row.original.requiere_licencia ? (
                <Badge variant="outline">Requiere ({row.original.licencias_count ?? 0})</Badge>
            ) : (
                <span className="text-xs text-muted-foreground">No requiere</span>
            ),
    },
    {
        accessorKey: 'estado',
        header: encabezado('Estado'),
        cell: ({ row }) => (
            <Badge variant={row.original.estado ? 'default' : 'destructive'}>
                {row.original.estado ? 'ACTIVO' : 'INACTIVO'}
            </Badge>
        ),
    },
    {
        accessorKey: 'created_at',
        header: encabezado('Creado'),
        cell: ({ row }) => <Auditoria usuario={row.original.creador?.name} fecha={row.original.created_at} />,
    },
    {
        accessorKey: 'updated_at',
        header: encabezado('Actualizado'),
        cell: ({ row }) => <Auditoria usuario={row.original.actualizador?.name} fecha={row.original.updated_at} />,
    },
    {
        id: 'actions',
        cell: ({ row }) => <Actions item={row.original} onUpdate={onUpdate} />,
    },
];
