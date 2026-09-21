// resources/js/pages/inventario/tipoActivos/trashed/components/columns.tsx
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import { TipoActivo } from "../../types/types";
import TrashedActions from "./TrashedActions";

export const trashedColumns = ({ onUpdate }: { onUpdate?: () => void }): ColumnDef<TipoActivo>[] => [
    {
        accessorKey: "abreviatura",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Abreviatura
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
    },
    {
        accessorKey: "nombre",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Nombre
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
    },
    {
        accessorKey: "descripcion",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Descripción
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => (
            <div className="text-xs text-muted-foreground max-w-[250px] truncate">
                {row.original.descripcion}
            </div>
        ),
    },
    {
        accessorKey: "deleted_at",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Eliminado
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => {
            const deletedAt = row.original.deleted_at;
            return (
                <div className="text-xs text-muted-foreground flex flex-col">
                    <div className="flex items-center gap-2">
                        <span>@{row.original.eliminador?.name || 'Sistema'}</span>
                    </div>
                    {deletedAt && (
                        <span>
                            {new Date(deletedAt).toLocaleDateString('es-PE')} |{' '}
                            {new Date(deletedAt).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    )}
                </div>
            );
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => <TrashedActions tipoActivo={row.original} onUpdate={onUpdate} />,
    }
];