// resources/js/pages/inventario/fabricantes/components/Actions.tsx
import { Pencil, Power, Trash2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useConfirmStore } from "@/stores/useConfirmStore";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { usePermissions } from "@/hooks/use-permissions";
import { SistemaOperativo } from "../types/types";
import inventario from "@/routes/inventario";
import SistemasOperativosFormDialog from "./SistemasOperativosFormDialog";

interface ActionsProps {
    sistemasOperativos: SistemaOperativo;
    onUpdate?: () => void;
}

export default function Actions({ sistemasOperativos, onUpdate }: ActionsProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();
    const handleToggleEstado = () => {
        setMenuOpen(false);
        const estaActivo = sistemasOperativos.estado;
        confirm({
            icon: estaActivo ? 'warning' : 'info',
            title: estaActivo ? 'Desactivar Sistema Operativo' : 'Activar Sistema Operativo',
            message: `¿Estás seguro de ${estaActivo ? 'desactivar' : 'activar'} "${sistemasOperativos.nombre_mostrar}"?`,
            onConfirm: () => router.patch(
                inventario.sistemasOperativos.cambiarEstado(sistemasOperativos.id),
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
            title: 'Eliminar Sistema Operativo',
            message: `¿Estás seguro de eliminar "${sistemasOperativos.nombre}"? Los datos eliminados se almacenarán en la papelera.`,
            onConfirm: () => router.delete(
                inventario.sistemasOperativos.destroy(sistemasOperativos.id),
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
                        disabled={!can('inventario.sistemas-operativos.editar')}
                    >
                        <Pencil className="mr-2 h-4 w-4" />
                        Editar
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onSelect={(e) => {
                            e.preventDefault();
                            handleToggleEstado();
                        }}
                        className={sistemasOperativos.estado ? 'text-yellow-600' : 'text-green-600'}
                        disabled={!can('inventario.sistemas-operativos.editar')}
                    >
                        <Power className="mr-2 h-4 w-4" />
                        {sistemasOperativos.estado ? 'Desactivar' : 'Activar'}
                    </DropdownMenuItem>

                    {sistemasOperativos.estado === false && (
                        <DropdownMenuItem
                            onSelect={(e) => {
                                e.preventDefault();
                                setMenuOpen(false);
                                handleDelete();
                            }}
                            className="text-red-600"
                            disabled={!can('inventario.sistemas-operativos.eliminar')}
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Eliminar
                        </DropdownMenuItem>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>

            <SistemasOperativosFormDialog
                open={editOpen}
                onOpenChange={setEditOpen}
                sistemaOperativo={sistemasOperativos}
                onSuccess={() => onUpdate?.()}
            />
        </>
    );
}