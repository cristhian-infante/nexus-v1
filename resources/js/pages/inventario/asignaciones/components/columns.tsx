import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Actions from "./Actions";
import { Asignacion } from "../types";

export const Column = ({ onUpdate }: { onUpdate?: () => void }): ColumnDef<Asignacion>[] => [
    {
        accessorKey: "equipo.etiqueta",
        header: ({ column }) => (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                Etiqueta
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => row.original.equipo?.etiqueta || '-',
    },
    {
        accessorKey: "persona.numero_documento",
        header: ({ column }) => (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                DNI
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => row.original.persona?.numero_documento || '-',
    },
    {
        accessorKey: "persona.nombres",
        header: ({ column }) => (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                Persona
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => `${row.original.persona?.nombres || ''} ${row.original.persona?.apellidos || ''}`.trim() || '-',
    },
    {
        accessorKey: "fecha_asignacion",
        header: ({ column }) => (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                Asignado
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => {
            const date = row.original.fecha_asignacion;
            return date ? new Date(date).toLocaleDateString('es-PE') : '-';
        },
    },
    {
        accessorKey: "fecha_devolucion",
        header: ({ column }) => (
            <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                Devuelto
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => {
            const date = row.original.fecha_devolucion;
            return date ? new Date(date).toLocaleDateString('es-PE') : '-';
        },
    },
    {
        id: "estado",
        accessorKey: "devuelto_en",
        header: "Estado",
        cell: ({ row }) => {
            const devuelto = row.original.fecha_devolucion !== null;
            const estadoEquipo = row.original.equipo?.estado;

            // Si tiene fecha de devolución, está devuelto
            if (devuelto) {
                return <Badge variant="destructive">DEVUELTO</Badge>;
            }

            // Si el equipo está INACTIVO, también podría considerarse devuelto
            if (estadoEquipo === "INACTIVO" || estadoEquipo === "BAJA") {
                return <Badge variant="destructive">DEVUELTO</Badge>;
            }

            // Si no tiene devolución y está activo, está vigente
            return <Badge variant="default">VIGENTE</Badge>;
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => <Actions asignacion={row.original} onUpdate={onUpdate} />,
    }
];