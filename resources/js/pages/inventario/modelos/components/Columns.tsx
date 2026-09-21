// resources/js/pages/inventario/modelos/components/Columns.tsx
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, Cpu, MemoryStick, HardDrive, Monitor, CircuitBoard, ChevronUp, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Actions from "./Actions";
import { Modelo } from "../types";

// Componente para mostrar especificaciones en fila expandida
export function ModeloSpecsRow({ modelo }: { modelo: Modelo }) {
    const specs = [
        { label: 'CPU', value: modelo.cpu, icon: <Cpu className="h-3.5 w-3.5" /> },
        { label: 'RAM', value: modelo.ram_gb ? `${modelo.ram_gb} GB` : null, icon: <MemoryStick className="h-3.5 w-3.5" /> },
        { label: 'Tipo Disco', value: modelo.tipo_disco_duro, icon: <HardDrive className="h-3.5 w-3.5" /> },
        { label: 'HDD', value: modelo.disco_duro_gb ? `${modelo.disco_duro_gb} GB` : null, icon: <HardDrive className="h-3.5 w-3.5" /> },
        { label: 'SSD', value: modelo.ssd_gb ? `${modelo.ssd_gb} GB` : null, icon: <HardDrive className="h-3.5 w-3.5" /> },
        { label: 'GPU', value: modelo.gpu, icon: <Monitor className="h-3.5 w-3.5" /> },
        { label: 'Motherboard', value: modelo.motherboard, icon: <CircuitBoard className="h-3.5 w-3.5" /> },
    ].filter(s => s.value);

    if (specs.length === 0) {
        return <div className="px-4 py-3 text-sm text-muted-foreground">Sin especificaciones técnicas</div>;
    }

    return (
        <div className="bg-muted/30 px-4 py-3">
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-4">
                {specs.map((spec, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-sm">
                        <span className="text-muted-foreground">{spec.icon}</span>
                        <span className="text-muted-foreground">{spec.label}:</span>
                        <span className="font-medium">{spec.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export const Column = ({
    onUpdate,
    fabricantes = [],
    tipoActivos = [],
}: {
    onUpdate?: () => void;
    fabricantes?: any[];
    tipoActivos?: any[];
}): ColumnDef<Modelo>[] => {
    return [
        {
            id: 'expand',
            header: () => null,
            cell: ({ row }) => {
                const modelo = row.original;
                const hasSpecs = !!(modelo.cpu || modelo.ram_gb || modelo.disco_duro_gb ||
                    modelo.tipo_disco_duro || modelo.ssd_gb || modelo.gpu ||
                    modelo.motherboard);

                if (!hasSpecs) {
                    return <span className="block w-7 text-center text-muted-foreground/30">—</span>;
                }

                return (
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                            e.stopPropagation();
                            row.toggleExpanded();
                        }}
                        className="h-7 w-7 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                        {row.getIsExpanded() ? (
                            <ChevronUp className="h-4 w-4" />
                        ) : (
                            <ChevronDown className="h-4 w-4" />
                        )}
                    </Button>
                );
            },
            size: 40,
        },
        {
            accessorKey: "tipo_activo.nombre",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="h-8 px-2 text-xs"
                >
                    Tipo
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                </Button>
            ),
            cell: ({ row }) => (
                <span className="text-sm">{row.original.tipo_activo?.nombre || '-'}</span>
            ),
        },
        {
            accessorKey: "fabricante.nombre",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="h-8 px-2 text-xs"
                >
                    Fabricante
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                </Button>
            ),
            cell: ({ row }) => (
                <span className="text-sm">{row.original.fabricante?.nombre || '-'}</span>
            ),
        },
        {
            accessorKey: "nombre",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="h-8 px-2 text-xs"
                >
                    Modelo
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                </Button>
            ),
            cell: ({ row }) => (
                <span className="font-medium text-sm">{row.original.nombre}</span>
            ),
        },
        {
            id: 'estado',
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="h-8 px-2 text-xs"
                >
                    Estado
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                </Button>
            ),
            cell: ({ row }) => (
                <Badge variant={row.original.estado ? 'default' : 'destructive'} className="text-xs">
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
                    className="h-8 px-2 text-xs"
                >
                    Creado
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                </Button>
            ),
            cell: ({ row }) => {
                const createdAt = row.original.created_at;
                return (
                    <div className="text-xs text-muted-foreground flex flex-col">
                        <span>@{row.original.creador?.name || 'Sistema'}</span>
                        {createdAt && (
                            <span className="text-[10px]">
                                {new Date(createdAt).toLocaleDateString('es-PE')}
                            </span>
                        )}
                    </div>
                );
            },
        },
        {
            id: 'actions',
            cell: ({ row }) => (
                <Actions
                    modelo={row.original}
                    onUpdate={onUpdate}
                    fabricantes={fabricantes}
                    tipoActivos={tipoActivos}
                />
            ),
        },

    ];
};