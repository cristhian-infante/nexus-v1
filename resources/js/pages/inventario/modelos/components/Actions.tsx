// resources/js/pages/inventario/modelos/components/Actions.tsx
import { Pencil, Power, Trash2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useConfirmStore } from "@/stores/useConfirmStore";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { usePermissions } from "@/hooks/use-permissions";
import inventario from "@/routes/inventario";
import { Modelo } from "../types";
import ModeloFormDialog from "./ModeloFormDialog";

interface ActionsProps {
    modelo: Modelo;
    onUpdate?: () => void;
    fabricantes?: any[];
    tipoActivos?: any[];
}

export default function Actions({ modelo, onUpdate, fabricantes = [], tipoActivos = [] }: ActionsProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const handleToggleEstado = () => {
        setMenuOpen(false);
        const estaActivo = modelo.estado;
        confirm({
            icon: estaActivo ? 'warning' : 'info',
            title: estaActivo ? 'Desactivar Modelo' : 'Activar Modelo',
            message: `¿Estás seguro de ${estaActivo ? 'desactivar' : 'activar'} "${modelo.nombre}"?`,
            onConfirm: () => router.patch(
                inventario.modelos.cambiarEstado(modelo.id),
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
            title: 'Eliminar Modelo',
            message: `¿Estás seguro de eliminar "${modelo.nombre}"? Los datos eliminados se almacenarán en la papelera.`,
            onConfirm: () => router.delete(
                inventario.modelos.destroy(modelo.id),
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
                        disabled={!can('inventario.modelos.editar')}
                    >
                        <Pencil className="mr-2 h-4 w-4" />
                        Editar
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onSelect={(e) => {
                            e.preventDefault();
                            handleToggleEstado();
                        }}
                        className={modelo.estado ? 'text-yellow-600' : 'text-green-600'}
                        disabled={!can('inventario.modelos.editar')}
                    >
                        <Power className="mr-2 h-4 w-4" />
                        {modelo.estado ? 'Desactivar' : 'Activar'}
                    </DropdownMenuItem>

                    {/* Solo mostrar Eliminar si está inactivo */}
                    {modelo.estado === false && (
                        <DropdownMenuItem
                            onSelect={(e) => {
                                e.preventDefault();
                                setMenuOpen(false);
                                handleDelete();
                            }}
                            className="text-red-600"
                            disabled={!can('inventario.modelos.eliminar')}
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Eliminar
                        </DropdownMenuItem>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>

            <ModeloFormDialog
                open={editOpen}
                onOpenChange={setEditOpen}
                modelo={modelo}
                onSuccess={() => onUpdate?.()}
                fabricantes={fabricantes}
                tipoActivos={tipoActivos}
            />
        </>
    );
}