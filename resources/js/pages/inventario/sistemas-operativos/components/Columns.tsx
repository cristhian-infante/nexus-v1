import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SistemaOperativo } from "../types/types";
import Actions from "./Actions";

export const Column = ({ onUpdate }: { onUpdate?: () => void }): ColumnDef<SistemaOperativo>[] => [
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
        accessorKey: "version",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Version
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
        accessorKey: "estado",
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
            <Badge variant={row.original.estado ? 'default' : 'destructive'}>
                {row.original.estado ? 'ACTIVO' : 'INACTIVO'}
            </Badge>
        ),
    },
    {
        accessorKey: "created_at",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Creado
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => {
            const createdAt = row.original.created_at;
            return (
                <div className="text-xs text-muted-foreground flex flex-col">
                    <div className="flex items-center gap-2">
                        <span>@{row.original.creador?.name || 'Sistema'}</span>
                    </div>
                    {createdAt && (
                        <div className="flex items-center gap-2 mt-1">
                            <span>
                                {new Date(createdAt).toLocaleDateString('es-PE')} |{' '}
                                {new Date(createdAt).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    )}
                </div>
            );
        },
    },
    {
        accessorKey: "updated_at",
        header: ({ column }) => (
            <Button
                variant="ghost"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Actualizado
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => {
            const updatedAt = row.original.updated_at;
            return (
                <div className="text-xs text-muted-foreground flex flex-col">
                    <div className="flex items-center gap-2">
                        <span>@{row.original.actualizador?.name || 'Sistema'}</span>
                    </div>
                    {updatedAt && (
                        <div className="flex items-center gap-2 mt-1">
                            <span>
                                {new Date(updatedAt).toLocaleDateString('es-PE')} |{' '}
                                {new Date(updatedAt).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    )}
                </div>
            );
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => <Actions sistemasOperativos={row.original} onUpdate={onUpdate} />,
    }
];