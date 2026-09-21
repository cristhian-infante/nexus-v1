// resources/js/pages/seguridad/usuarios/components/trashed/columns.tsx

import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Usuario } from "../../types";
import TrashedActions from "./TrashedActions";
import { formatFechaHora } from "@/lib/formatters";

interface Props {
    onUpdate?: () => void;
}

export const getTrashedColumns = ({ onUpdate }: Props): ColumnDef<Usuario>[] => [
    {
        accessorKey: "name",
        header: ({ column }) => (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                Nombre <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => (
            <span className="font-medium">{row.original.name}</span>
        ),
    },
    {
        accessorKey: "email",
        header: ({ column }) => (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                Email <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
    },
    {
        accessorKey: "estado",
        header: ({ column }) => (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                Estado <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => (
            <Badge variant={row.original.estado ? 'default' : 'destructive'}>
                {row.original.estado ? 'Activo' : 'Inactivo'}
            </Badge>
        ),
    },
    {
        accessorKey: "deleted_at",
        header: ({ column }) => (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                Eliminado <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => (
            <div className="flex flex-col text-xs text-muted-foreground">
                <span>@{row.original.eliminador?.name || 'Sistema'}</span>
                {row.original.deleted_at && (
                    <span>{formatFechaHora(row.original.deleted_at)}</span>
                )}
            </div>
        ),
    },
    {
        id: 'actions',
        cell: ({ row }) => <TrashedActions usuario={row.original} onUpdate={onUpdate} />,
    },
];