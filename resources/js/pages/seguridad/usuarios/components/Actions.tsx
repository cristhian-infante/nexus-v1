// resources/js/pages/seguridad/usuarios/components/Actions.tsx

import { Pencil, Power, Trash2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useConfirmStore } from "@/stores/useConfirmStore";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { usePermissions } from "@/hooks/use-permissions";
import UsuarioFormDialog from "./Dialogs/UsuarioFormDialog";
import { Usuario, Role, SelectOption } from "../types";
import seguridad from "@/routes/seguridad";

interface Props {
    usuario: Usuario;
    roles: Role[];
    empresas: SelectOption[];
    sedes: SelectOption[];
    cargos: SelectOption[];
    onUpdate?: () => void;
}

export default function Actions({ usuario, roles, empresas, sedes, cargos, onUpdate }: Props) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const handleToggleEstado = () => {
        setMenuOpen(false);
        confirm({
            icon: usuario.estado ? 'warning' : 'info',
            title: usuario.estado ? 'Desactivar usuario' : 'Activar usuario',
            message: `¿Estás seguro de ${usuario.estado ? 'desactivar' : 'activar'} a "${usuario.name}"?`,
            onConfirm: () => router.patch(
                seguridad.usuarios.cambiarEstado(usuario.id),
                {},
                { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
            ),
        });
    };

    const handleDelete = () => {
        setMenuOpen(false);
        confirm({
            icon: 'warning',
            title: 'Eliminar usuario',
            message: `¿Enviar a "${usuario.name}" a la papelera?`,
            onConfirm: () => router.delete(
                seguridad.usuarios.destroy(usuario.id),
                { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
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
                        disabled={!can('seguridad.usuarios.editar')}
                    >
                        <Pencil className="mr-2 h-4 w-4" />
                        Editar
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onSelect={(e) => {
                            e.preventDefault();
                            handleToggleEstado();
                        }}
                        className={usuario.estado ? 'text-yellow-600' : 'text-green-600'}
                        disabled={!can('seguridad.usuarios.cambiar-estado')}
                    >
                        <Power className="mr-2 h-4 w-4" />
                        {usuario.estado ? 'Desactivar' : 'Activar'}
                    </DropdownMenuItem>

                    {!usuario.estado && (
                        <DropdownMenuItem
                            onSelect={(e) => {
                                e.preventDefault();
                                handleDelete();
                            }}
                            className="text-red-600"
                            disabled={!can('seguridad.usuarios.eliminar')}
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Eliminar
                        </DropdownMenuItem>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>

            <UsuarioFormDialog
                open={editOpen}
                onOpenChange={setEditOpen}
                usuario={usuario}
                roles={roles}
                empresas={empresas}
                sedes={sedes}
                cargos={cargos}
                onSuccess={() => onUpdate?.()}
            />
        </>
    );
}