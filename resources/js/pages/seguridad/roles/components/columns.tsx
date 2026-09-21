// resources/js/pages/seguridad/roles/components/columns.tsx

import { ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { ArrowUpDown, ShieldCheck, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Role } from '../types';
import Actions from './Actions';

interface GetRoleColumnsProps {
    onEdit: (role: Role) => void;
    onUpdate?: () => void;
}

export const getRoleColumns = ({ onEdit, onUpdate }: GetRoleColumnsProps): ColumnDef<Role>[] => [
    {
        accessorKey: 'name',
        header: ({ column }) => (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
                Rol
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => (
            <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span className="font-medium">{row.original.name}</span>
            </div>
        ),
    },
    {
        id: 'permisos',
        header: 'Permisos',
        cell: ({ row }) => {
            const total = row.original.permissions_count ?? row.original.permissions?.length ?? 0;
            return (
                <Badge variant={total > 0 ? 'default' : 'outline'} className="font-normal">
                    {total} {total === 1 ? 'permiso' : 'permisos'}
                </Badge>
            );
        },
    },
    {
        id: 'usuarios',
        header: 'Usuarios',
        cell: ({ row }) => (
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Users className="h-3.5 w-3.5" />
                {row.original.users_count ?? 0}
            </div>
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
            const createdAt = row.original.created_at;
            if (!createdAt) return <span className="text-xs text-muted-foreground">—</span>;
            return (
                <span className="text-xs text-muted-foreground">
                    {new Date(createdAt).toLocaleDateString('es-PE')} |{' '}
                    {new Date(createdAt).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}
                </span>
            );
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => <Actions role={row.original} onEdit={onEdit} onUpdate={onUpdate} />,
    },
];
