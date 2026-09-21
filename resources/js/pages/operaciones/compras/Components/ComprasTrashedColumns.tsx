// resources/js/pages/operaciones/compras/components/ComprasTrashedColumns.tsx

import { ColumnDef } from "@tanstack/react-table";
import { Compra } from "../types/compra";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUpDown } from "lucide-react";
import Actions from "./Actions";
import { formatFecha, formatMonto, simboloMoneda } from "@/lib/formatters";
import { cn } from "@/lib/utils";

const ESTADO_BADGE: Record<string, string> = {
    COTIZANDO: "bg-slate-50 text-slate-700 border-slate-200",
    APROBADA: "bg-blue-50 text-blue-700 border-blue-200",
    PENDIENTE_PAGO: "bg-amber-50 text-amber-700 border-amber-200",
    PAGADA: "bg-violet-50 text-violet-700 border-violet-200",
    RECIBIDA: "bg-emerald-50 text-emerald-700 border-emerald-200",
    CANCELADA: "bg-rose-50 text-rose-700 border-rose-200",
};

const ESTADO_LABEL: Record<string, string> = {
    COTIZANDO: "Cotizando",
    APROBADA: "Aprobada",
    PENDIENTE_PAGO: "Pendiente de pago",
    PAGADA: "Pagada",
    RECIBIDA: "Recibida",
    CANCELADA: "Cancelada",
};

export const ComprasTrashedColumns = ({
    onUpdate,
}: {
    onUpdate?: () => void;
}): ColumnDef<Compra>[] => [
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
            cell: ({ row }) => (
                <span className="font-medium">{row.original.numero_compra}</span>
            ),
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
            cell: ({ row }) => (
                <Badge
                    variant="outline"
                    className={cn("border", ESTADO_BADGE[row.original.estado_compra])}
                >
                    {ESTADO_LABEL[row.original.estado_compra] ??
                        row.original.estado_compra}
                </Badge>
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
            cell: ({ row }) => (
                <span className="font-medium tabular-nums">
                    {simboloMoneda(row.original.moneda)} {formatMonto(row.original.total)}
                </span>
            ),
        },
        {
            accessorKey: "deleted_at",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Eliminada
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => (
                <div className="flex flex-col text-xs">
                    <span>{formatFecha(row.original.deleted_at)}</span>
                    {row.original.eliminado_por?.name && (
                        <span className="text-muted-foreground">
                            por {row.original.eliminado_por.name}
                        </span>
                    )}
                </div>
            ),
        },
        {
            id: "actions",
            cell: ({ row }) => (
                <Actions
                    compra={row.original}
                    onUpdate={onUpdate}
                    variant="trashed"
                />
            ),
        },
    ];