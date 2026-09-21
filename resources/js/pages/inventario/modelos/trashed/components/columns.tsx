// resources/js/pages/inventario/modelos/trashed/components/columns.tsx
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import TrashedActions from "./TrashedActions";
import { Modelo } from "../../types";

export const trashedColumns = ({ onUpdate }: { onUpdate?: () => void }): ColumnDef<Modelo>[] => [
    {
        accessorKey: "tipo_activo.nombre",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Tipo
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => row.original.tipo_activo?.nombre || '-',
    },
    {
        accessorKey: "fabricante.nombre",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Fabricante
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => row.original.fabricante?.nombre || '-',
    },
    {
        accessorKey: "nombre",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Modelo
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
    },
    {
        accessorKey: "cpu",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                CPU
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => row.original.cpu || '-',
    },
    {
        accessorKey: "ram_gb",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                RAM (GB)
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => row.original.ram_gb || '-',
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
        cell: ({ row }) => <TrashedActions modelo={row.original} onUpdate={onUpdate} />,
    }
];