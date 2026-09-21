// resources/js/pages/inventario/fabricantes/components/Actions.tsx
import { Pencil, Power, Trash2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useConfirmStore } from "@/stores/useConfirmStore";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { usePermissions } from "@/hooks/use-permissions";
import { TipoActivo } from "../types/types";
import inventario from "@/routes/inventario";
import TipoActivoFormDialog from "./TipoActivoFormDialog";

interface ActionsProps {
    tipoActivo: TipoActivo;
    onUpdate?: () => void;
}

export default function Actions({ tipoActivo, onUpdate }: ActionsProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();
    const handleToggleEstado = () => {
        setMenuOpen(false);
        const estaActivo = tipoActivo.estado;
        confirm({
            icon: estaActivo ? 'warning' : 'info',
            title: estaActivo ? 'Desactivar tipo de activo' : 'Activar tipo de activo',
            message: `¿Estás seguro de ${estaActivo ? 'desactivar' : 'activar'} "${tipoActivo.nombre}"?`,
            onConfirm: () => router.patch(
                inventario.tipoActivos.cambiarEstado(tipoActivo.id),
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
            title: 'Eliminar tipo de activo',
            message: `¿Estás seguro de eliminar "${tipoActivo.nombre}"? Los datos eliminados se almacenarán en la papelera.`,
            onConfirm: () => router.delete(
                inventario.tipoActivos.destroy(tipoActivo.id),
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
                        disabled={!can('inventario.tipo-activos.editar')}
                    >
                        <Pencil className="mr-2 h-4 w-4" />
                        Editar
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onSelect={(e) => {
                            e.preventDefault();
                            handleToggleEstado();
                        }}
                        className={tipoActivo.estado ? 'text-yellow-600' : 'text-green-600'}
                        disabled={!can('inventario.tipo-activos.editar')}
                    >
                        <Power className="mr-2 h-4 w-4" />
                        {tipoActivo.estado ? 'Desactivar' : 'Activar'}
                    </DropdownMenuItem>

                    {tipoActivo.estado === false && (
                        <DropdownMenuItem
                            onSelect={(e) => {
                                e.preventDefault();
                                setMenuOpen(false);
                                handleDelete();
                            }}
                            className="text-red-600"
                            disabled={!can('inventario.tipo-activos.eliminar')}
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Eliminar
                        </DropdownMenuItem>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>

            <TipoActivoFormDialog
                open={editOpen}
                onOpenChange={setEditOpen}
                tipoActivo={tipoActivo}
                onSuccess={() => onUpdate?.()}
            />
        </>
    );
}