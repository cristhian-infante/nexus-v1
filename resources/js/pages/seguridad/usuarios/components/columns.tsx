// resources/js/pages/seguridad/usuarios/components/columns.tsx

import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import { Link } from "@inertiajs/react";
import { Badge } from "@/components/ui/badge";
import Actions from "./Actions";
import { Usuario, Role, SelectOption } from "../types";
import seguridad from "@/routes/seguridad";

interface Props {
    onUpdate?: () => void;
    roles: Role[];
    empresas: SelectOption[];
    sedes: SelectOption[];
    cargos: SelectOption[];
}

export const getUsuarioColumns = ({
    onUpdate,
    roles,
    empresas,
    sedes,
    cargos,
}: Props): ColumnDef<Usuario>[] => [
        {
            accessorKey: "name",
            header: ({ column }) => (
                <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                    Nombre <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => (
                <Link href={seguridad.usuarios.show(row.original.id)} className="hover:underline">
                    {row.original.name}
                </Link>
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
            accessorKey: "created_at",
            header: ({ column }) => (
                <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                    Creado <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => (
                <div className="text-xs text-muted-foreground">
                    @{row.original.creador?.name || 'Sistema'} · {new Date(row.original.created_at).toLocaleDateString('es-PE')}
                </div>
            ),
        },
        {
            id: 'actions',
            cell: ({ row }) => (
                <Actions
                    usuario={row.original}
                    roles={roles}
                    empresas={empresas}
                    sedes={sedes}
                    cargos={cargos}
                    onUpdate={onUpdate}
                />
            ),
        },
    ];