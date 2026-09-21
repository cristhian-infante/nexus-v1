import { ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { ArrowUpDown, PenTool } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { FirmaUsuario } from '../types';
import Actions from './Actions';

export const Column = ({ onUpdate }: { onUpdate?: () => void }): ColumnDef<FirmaUsuario>[] => [
    {
        accessorKey: 'nombre_mostrar',
        header: ({ column }) => (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
                Nombre
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => (
            <div className="flex items-center gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <PenTool className="h-4 w-4" />
                </div>
                <div className="flex flex-col min-w-0">
                    <span className="text-sm font-semibold truncate">
                        {row.original.nombre_mostrar}
                    </span>
                    <span className="text-xs text-muted-foreground truncate">
                        {row.original.cargo ?? 'Sin cargo'}
                    </span>
                </div>
            </div>
        ),
    },
    {
        id: 'user',
        header: 'Usuario',
        cell: ({ row }) => (
            <div className="flex flex-col text-xs">
                <span className="font-medium">{row.original.user?.name ?? '—'}</span>
                <span className="text-muted-foreground">{row.original.user?.email ?? '—'}</span>
            </div>
        ),
    },
    {
        id: 'firma',
        header: 'Firma',
        cell: ({ row }) =>
            row.original.url ? (
                <div className="w-24 h-10 rounded border bg-white flex items-center justify-center overflow-hidden">
                    <img
                        src={row.original.url}
                        alt="Firma"
                        className="max-w-full max-h-full object-contain"
                    />
                </div>
            ) : (
                <span className="text-xs text-muted-foreground">—</span>
            ),
    },
    {
        accessorKey: 'activo',
        header: 'Estado',
        cell: ({ row }) => (
            <Badge variant={row.original.activo ? 'default' : 'secondary'}>
                {row.original.activo ? 'ACTIVO' : 'INACTIVO'}
            </Badge>
        ),
    },
    {
        accessorKey: 'created_at',
        header: ({ column }) => (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
                Creado
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => {
            const c = row.original.created_at;
            return (
                <div className="text-xs text-muted-foreground flex flex-col">
                    <span>@{row.original.creador?.name || 'Sistema'}</span>
                    {c && (
                        <span>
                            {new Date(c).toLocaleDateString('es-PE')} |{' '}
                            {new Date(c).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    )}
                </div>
            );
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => <Actions firma={row.original} onUpdate={onUpdate} />,
    },
];