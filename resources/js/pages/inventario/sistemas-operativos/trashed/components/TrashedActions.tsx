// resources/js/pages/inventario/fabricantes/trashed/components/TrashedActions.tsx
import { RotateCw, Trash2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useConfirmStore } from "@/stores/useConfirmStore";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { usePermissions } from "@/hooks/use-permissions";
import inventario from "@/routes/inventario";
import { SistemaOperativo } from "../../types/types";

interface TrashedActionsProps {
    sistemasOperativos: SistemaOperativo;
    onUpdate?: () => void;
}

export default function TrashedActions({ sistemasOperativos, onUpdate }: TrashedActionsProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const handleRestore = () => {
        setMenuOpen(false);
        confirm({
            icon: 'info',
            title: 'Restaurar Sistema Operativo',
            message: `¿Estás seguro de restaurar "${sistemasOperativos.nombre}"?`,
            onConfirm: () => router.patch(
                inventario.sistemasOperativos.restaurar(sistemasOperativos.id),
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
            message: `¿Estás seguro de eliminar definitivamente "${sistemasOperativos.nombre}"? Esta acción no se puede deshacer.`,
            onConfirm: () => router.delete(
                inventario.sistemasOperativos.eliminarDefinitivo(sistemasOperativos.id),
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
                    disabled={!can('inventario.sistemas-operativos.restaurar')}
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
                    disabled={!can('inventario.sistemas-operativos.eliminar-definitivo')}
                >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Eliminar definitivamente
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}