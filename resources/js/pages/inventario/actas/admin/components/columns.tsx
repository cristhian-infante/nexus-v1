// resources/js/pages/inventario/actas/admin/components/columns.tsx
import { ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { ArrowUpDown, Eye } from 'lucide-react';
import { Link } from '@inertiajs/react';
import actasRoutes from '@/routes/inventario/actas';
import { Acta } from '../../types/types';
import { EstadoBadge } from '../../components/EstadoBadge';
import { TipoBadge } from '../../components/TipoBadge';

export const Column = (): ColumnDef<Acta>[] => [
    {
        accessorKey: 'codigo_documento',
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            >
                Código
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => (
            <div className="flex flex-col">
                <span className="font-mono font-semibold text-sm">
                    {row.original.codigo_documento}
                </span>
                <span className="text-xs text-muted-foreground">
                    v{row.original.version}
                </span>
            </div>
        ),
    },
    {
        accessorKey: 'tipo_documento',
        header: 'Tipo',
        cell: ({ row }) => <TipoBadge tipo={row.original.tipo_documento} />,
    },
    {
        id: 'equipo',
        header: 'Equipo',
        cell: ({ row }) => {
            const equipo = row.original.snapshot_datos?.equipo;
            if (!equipo) return <span className="text-muted-foreground">—</span>;

            return (
                <div className="flex flex-col">
                    <span className="font-medium text-sm">{equipo.etiqueta}</span>
                    <span className="text-xs text-muted-foreground">
                        {equipo.fabricante?.nombre} {equipo.modelo?.nombre}
                    </span>
                </div>
            );
        },
    },
    {
        id: 'beneficiario',
        header: 'Beneficiario',
        cell: ({ row }) => {
            const persona = row.original.snapshot_datos?.persona;
            if (!persona) return <span className="text-muted-foreground">—</span>;

            return (
                <div className="flex flex-col">
                    <span className="font-medium text-sm">
                        {persona.nombres} {persona.apellidos}
                    </span>
                    <span className="text-xs text-muted-foreground">
                        {persona.correo}
                    </span>
                </div>
            );
        },
    },
    {
        accessorKey: 'estado_aprobacion',
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            >
                Estado
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => <EstadoBadge estado={row.original.estado_aprobacion} />,
    },
    {
        accessorKey: 'created_at',
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            >
                Creada
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => {
            const fecha = row.original.created_at;
            return (
                <div className="text-xs text-muted-foreground">
                    {new Date(fecha).toLocaleDateString('es-PE')} |{' '}
                    {new Date(fecha).toLocaleTimeString('es-PE', {
                        hour: '2-digit',
                        minute: '2-digit',
                    })}
                </div>
            );
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => (
            <Link href={actasRoutes.show(row.original.id)}>
                <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4 mr-1" />
                    Ver
                </Button>
            </Link>
        ),
    },
];