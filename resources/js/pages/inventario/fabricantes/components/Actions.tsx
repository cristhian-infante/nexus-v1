// resources/js/pages/inventario/fabricantes/components/Actions.tsx
import { Pencil, Power, Trash2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useConfirmStore } from "@/stores/useConfirmStore";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { usePermissions } from "@/hooks/use-permissions";
import inventario from "@/routes/inventario";
import FabricanteFormDialog from "./FabricanteFormDialog";
import { Fabricante } from "../types/types";

interface ActionsProps {
    fabricante: Fabricante;
    onUpdate?: () => void;
}

export default function Actions({ fabricante, onUpdate }: ActionsProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();
    const handleToggleEstado = () => {
        setMenuOpen(false);
        const estaActivo = fabricante.estado;
        confirm({
            icon: estaActivo ? 'warning' : 'info',
            title: estaActivo ? 'Desactivar fabricante' : 'Activar fabricante',
            message: `¿Estás seguro de ${estaActivo ? 'desactivar' : 'activar'} "${fabricante.nombre}"?`,
            onConfirm: () => router.patch(
                inventario.fabricantes.cambiarEstado(fabricante.id),
                {},
                {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: () => onUpdate?.(),
                }
            ),
        });
    };

    const handleDelete = () => {
        setMenuOpen(false);
        confirm({
            icon: 'warning',
            title: 'Eliminar fabricante',
            message: `¿Estás seguro de eliminar "${fabricante.nombre}"? Los datos eliminados se almacenarán en la papelera.`,
            onConfirm: () => router.delete(
                inventario.fabricantes.destroy(fabricante.id),
                {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: () => onUpdate?.(),
                }
            ),
        });
    };

    return (
        <>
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
                            setMenuOpen(false);
                            setTimeout(() => setEditOpen(true), 50);
                        }}
                        disabled={!can('inventario.fabricantes.editar')}
                    >
                        <Pencil className="mr-2 h-4 w-4" />
                        Editar
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onSelect={(e) => {
                            e.preventDefault();
                            handleToggleEstado();
                        }}
                        className={fabricante.estado ? 'text-yellow-600' : 'text-green-600'}
                        disabled={!can('inventario.fabricantes.editar')}
                    >
                        <Power className="mr-2 h-4 w-4" />
                        {fabricante.estado ? 'Desactivar' : 'Activar'}
                    </DropdownMenuItem>

                    {fabricante.estado === false && (
                        <DropdownMenuItem
                            onSelect={(e) => {
                                e.preventDefault();
                                setMenuOpen(false);
                                handleDelete();
                            }}
                            className="text-red-600"
                            disabled={!can('inventario.fabricantes.eliminar')}
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Eliminar
                        </DropdownMenuItem>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>

            <FabricanteFormDialog
                open={editOpen}
                onOpenChange={setEditOpen}
                fabricante={fabricante}
                onSuccess={() => onUpdate?.()}
            />
        </>
    );
}