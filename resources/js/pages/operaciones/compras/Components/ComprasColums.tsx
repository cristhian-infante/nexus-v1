import { ColumnDef } from "@tanstack/react-table";
import { Compra } from "../types/compra";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import Actions from "./Actions";
import { router } from "@inertiajs/react";
import operaciones from "@/routes/operaciones";

export const ComprasColumns = ({ onUpdate }: { onUpdate?: () => void }): ColumnDef<Compra>[] => [
    {
        accessorKey: "numero_compra",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                N° compra
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => {
            const numero_compra = row.original.numero_compra;
            return (
                <Button
                    variant="link"
                    onClick={() => router.visit(operaciones.compras.show(String(numero_compra)))}
                >
                    {numero_compra}
                </Button>
            );
        },
    },
    {
        accessorKey: "proveedor",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Proveedor
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
    },
    {
        accessorKey: "fecha_compra",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Fecha
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => {
            const updatedAt = row.original.updated_at;
            return (
                <span>
                    {new Date(updatedAt).toLocaleDateString('es-PE')} |{' '}
                    {new Date(updatedAt).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}
                </span>
            );
        },
    },
    {
        accessorKey: "items_count",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Ítems
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
    },
    {
        accessorKey: "estado_compra",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Estado
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
    },
    {
        accessorKey: "total",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Total
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue("total"));
            const moneda = row.original.moneda;

            const formatted = new Intl.NumberFormat("es-PE", {
                style: "currency",
                currency: moneda === "USD" ? "USD" : "PEN",
            }).format(amount);

            return <div className="font-medium">{formatted}</div>;
        }
    },
    {
        id: 'actions',
        cell: ({ row }) => <Actions compra={row.original} onUpdate={onUpdate} />,
    }
]