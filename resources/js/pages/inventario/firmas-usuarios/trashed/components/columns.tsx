import { ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { ArrowUpDown } from 'lucide-react';
import { FirmaUsuario } from '../../types';
import TrashedActions from './TrashedActions';

export const trashedColumns = ({ onUpdate }: { onUpdate?: () => void }): ColumnDef<FirmaUsuario>[] => [
    {
        accessorKey: 'nombre_mostrar',
        header: ({ column }) => (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
                Nombre
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => (
            <span className="text-sm font-semibold">{row.original.nombre_mostrar}</span>
        ),
    },
    {
        accessorKey: 'cargo',
        header: 'Cargo',
        cell: ({ row }) => row.original.cargo ?? '—',
    },
    {
        accessorKey: 'deleted_at',
        header: ({ column }) => (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
                Eliminado
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => {
            const d = row.original.deleted_at;
            return (
                <div className="text-xs text-muted-foreground flex flex-col">
                    <span>@{row.original.eliminador?.name || 'Sistema'}</span>
                    {d && (
                        <span>
                            {new Date(d).toLocaleDateString('es-PE')} |{' '}
                            {new Date(d).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    )}
                </div>
            );
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => <TrashedActions firma={row.original} onUpdate={onUpdate} />,
    },
];