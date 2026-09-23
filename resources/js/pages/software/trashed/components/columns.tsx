// resources/js/pages/software/trashed/components/columns.tsx
import { ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { ArrowUpDown } from 'lucide-react';
import type { Software } from '../../types';
import { Auditoria } from '../../components/Columns';
import TrashedActions from './TrashedActions';

const encabezado =
    (titulo: string): ColumnDef<Software>['header'] =>
    ({ column }) => (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
            {titulo}
            <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
    );

export const trashedColumns = ({ onUpdate }: { onUpdate?: () => void }): ColumnDef<Software>[] => [
    {
        accessorKey: 'nombre',
        header: encabezado('Nombre'),
    },
    {
        accessorKey: 'version',
        header: encabezado('Versión'),
        cell: ({ row }) => row.original.version || '—',
    },
    {
        accessorKey: 'fabricante',
        header: 'Fabricante',
        cell: ({ row }) => row.original.fabricante || '—',
    },
    {
        accessorKey: 'deleted_at',
        header: encabezado('Eliminado'),
        cell: ({ row }) => <Auditoria usuario={row.original.eliminador?.name} fecha={row.original.deleted_at} />,
    },
    {
        id: 'actions',
        cell: ({ row }) => <TrashedActions item={row.original} onUpdate={onUpdate} />,
    },
];
