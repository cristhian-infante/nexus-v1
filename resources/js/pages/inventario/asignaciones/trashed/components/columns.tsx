import { ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { ArrowUpDown } from 'lucide-react';
import { Asignacion } from '../../types';
import TrashedActions from './TrashedActions';

export const trashedColumns = ({
    onUpdate,
}: {
    onUpdate?: () => void;
}): ColumnDef<Asignacion>[] => [
    {
        accessorKey: 'equipo.etiqueta',
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            >
                Equipo
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => (
            <span className="font-mono font-medium">
                {row.original.equipo?.etiqueta ?? '—'}
            </span>
        ),
    },
    {
        id: 'persona',
        header: 'Persona',
        cell: ({ row }) => {
            const p = row.original.persona;
            return p ? `${p.nombres} ${p.apellidos ?? ''}`.trim() : '—';
        },
    },
    {
        accessorKey: 'fecha_asignacion',
        header: 'Asignado',
        cell: ({ row }) => {
            const d = row.original.fecha_asignacion;
            return d ? new Date(d).toLocaleDateString('es-PE') : '—';
        },
    },
    {
        accessorKey: 'deleted_at',
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            >
                Eliminado
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => {
            const deletedAt = row.original.deleted_at;
            return (
                <div className="text-xs text-muted-foreground flex flex-col">
                    <span>@{row.original.eliminador?.name || 'Sistema'}</span>
                    {deletedAt && (
                        <span>
                            {new Date(deletedAt).toLocaleDateString('es-PE')} |{' '}
                            {new Date(deletedAt).toLocaleTimeString('es-PE', {
                                hour: '2-digit',
                                minute: '2-digit',
                            })}
                        </span>
                    )}
                </div>
            );
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => (
            <TrashedActions asignacion={row.original} onUpdate={onUpdate} />
        ),
    },
];