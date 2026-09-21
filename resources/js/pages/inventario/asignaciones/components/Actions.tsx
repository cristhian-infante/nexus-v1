// resources/js/pages/inventario/asignaciones/components/Actions.tsx
import { Eye, MoreHorizontal, RotateCw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { usePermissions } from "@/hooks/use-permissions";
import { useConfirmStore } from "@/stores/useConfirmStore";
import inventario from "@/routes/inventario";
import { Asignacion } from "../types";

interface ActionsProps {
    asignacion: Asignacion;
    onUpdate?: () => void;
}

export default function Actions({ asignacion, onUpdate }: ActionsProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const { can } = usePermissions();
    const confirm = useConfirmStore((state) => state.confirm);

    const handleShow = () => {
        setMenuOpen(false);
        router.visit(inventario.asignaciones.show(asignacion.id));
    };

    const handleDevolver = () => {
        setMenuOpen(false);
        router.visit(inventario.asignaciones.devolver.form(asignacion.id));
    };

    const handleEliminar = () => {
        setMenuOpen(false);
        confirm({
            icon: 'warning',
            title: 'Eliminar asignación',
            message: `¿Enviar la asignación de "${asignacion.equipo?.etiqueta}" a la papelera? Podrás restaurarla después.`,
            onConfirm: () =>
                router.delete(inventario.asignaciones.destroy(asignacion.id), {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: () => onUpdate?.(),
                }),
        });
    };

    const esVigente = !asignacion.fecha_devolucion;
    const puedeEliminar = !esVigente && can('inventario.asignaciones.eliminar');

    return (
        <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem
                    onSelect={(e) => {
                        e.preventDefault();
                        handleShow();
                    }}
                >
                    <Eye className="mr-2 h-4 w-4" />
                    Ver Detalle
                </DropdownMenuItem>

                {esVigente && can('inventario.asignaciones.devolver') && (
                    <DropdownMenuItem
                        onSelect={(e) => {
                            e.preventDefault();
                            handleDevolver();
                        }}
                        className="text-amber-600 focus:text-amber-700"
                    >
                        <RotateCw className="mr-2 h-4 w-4" />
                        Devolver
                    </DropdownMenuItem>
                )}

                {puedeEliminar && (
                    <DropdownMenuItem
                        onSelect={(e) => {
                            e.preventDefault();
                            handleEliminar();
                        }}
                        className="text-red-600 focus:text-red-700"
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Eliminar
                    </DropdownMenuItem>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}