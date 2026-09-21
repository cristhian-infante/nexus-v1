// resources/js/pages/inventario/fabricantes/trashed/components/columns.tsx
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import { Fabricante } from "../../types/types";
import TrashedActions from "./TrashedActions";

export const trashedColumns = ({ onUpdate }: { onUpdate?: () => void }): ColumnDef<Fabricante>[] => [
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
        cell: ({ row }) => <TrashedActions fabricante={row.original} onUpdate={onUpdate} />,
    }
];