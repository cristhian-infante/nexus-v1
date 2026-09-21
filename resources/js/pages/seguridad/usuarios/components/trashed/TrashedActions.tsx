// resources/js/pages/seguridad/usuarios/components/trashed/TrashedActions.tsx

import { RotateCw, Trash2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useConfirmStore } from "@/stores/useConfirmStore";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { usePermissions } from "@/hooks/use-permissions";
import seguridad from "@/routes/seguridad";
import { Usuario } from "../../types";

interface Props {
    usuario: Usuario;
    onUpdate?: () => void;
}

export default function TrashedActions({ usuario, onUpdate }: Props) {
    const [menuOpen, setMenuOpen] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const handleRestore = () => {
        setMenuOpen(false);
        confirm({
            icon: 'info',
            title: 'Restaurar usuario',
            message: `¿Estás seguro de restaurar a "${usuario.name}"?`,
            onConfirm: () =>
                router.patch(
                    seguridad.usuarios.restaurar(usuario.id),
                    {},
                    {
                        preserveScroll: true,
                        preserveState: true,
                        onSuccess: () => onUpdate?.(),
                    }
                ),
        });
    };

    const handleForceDelete = () => {
        setMenuOpen(false);
        confirm({
            icon: 'error',
            title: 'Eliminar definitivamente',
            message: `¿Estás seguro de eliminar definitivamente a "${usuario.name}"? Esta acción no se puede deshacer.`,
            onConfirm: () =>
                router.delete(
                    seguridad.usuarios.eliminarDefinitivo(usuario.id),
                    {
                        preserveScroll: true,
                        preserveState: true,
                        onSuccess: () => onUpdate?.(),
                    }
                ),
        });
    };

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
                        handleRestore();
                    }}
                    disabled={!can('seguridad.usuarios.restaurar')}
                >
                    <RotateCw className="mr-2 h-4 w-4" />
                    Restaurar
                </DropdownMenuItem>

                <DropdownMenuItem
                    onSelect={(e) => {
                        e.preventDefault();
                        handleForceDelete();
                    }}
                    className="text-red-600"
                    disabled={!can('seguridad.usuarios.eliminar-definitivo')}
                >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Eliminar definitivamente
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}