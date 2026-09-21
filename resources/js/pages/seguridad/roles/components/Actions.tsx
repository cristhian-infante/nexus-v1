// resources/js/pages/seguridad/roles/components/Actions.tsx

import { Pencil, Trash2, MoreHorizontal, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useConfirmStore } from '@/stores/useConfirmStore';
import { router } from '@inertiajs/react';
import { useState } from 'react';
import { usePermissions } from '@/hooks/use-permissions';
import seguridad from '@/routes/seguridad';
import { Role } from '../types';

interface ActionsProps {
    role: Role;
    onEdit: (role: Role) => void;
    onUpdate?: () => void;
}

// Ajusta esta lista a los nombres exactos de los roles que no deben poder
// editarse ni eliminarse desde la interfaz (típicamente el rol raíz del sistema).
const ROLES_PROTEGIDOS = ['Super Admin', 'super-admin'];

export default function Actions({ role, onEdit, onUpdate }: ActionsProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const esProtegido = ROLES_PROTEGIDOS.includes(role.name);
    const tieneUsuarios = (role.users_count ?? 0) > 0;

    const handleDelete = () => {
        setMenuOpen(false);
        confirm({
            icon: 'warning',
            title: 'Eliminar rol',
            message: tieneUsuarios
                ? `"${role.name}" está asignado a ${role.users_count} usuario(s) y dejarán de tener esos permisos. Esta acción no se puede deshacer. ¿Deseas continuar?`
                : `¿Estás seguro de eliminar el rol "${role.name}"? Esta acción no se puede deshacer.`,
            onConfirm: () =>
                router.delete(seguridad.roles.destroy(role.id).url, {
                    preserveScroll: true,
                    onSuccess: () => onUpdate?.(),
                }),
        });
    };

    if (esProtegido) {
        return (
            <div className="flex items-center justify-end pr-2 text-muted-foreground" title="Rol del sistema, no editable">
                <Lock className="h-4 w-4" />
            </div>
        );
    }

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
                        setMenuOpen(false);
                        onEdit(role);
                    }}
                    disabled={!can('seguridad.roles.editar')}
                >
                    <Pencil className="mr-2 h-4 w-4" />
                    Editar permisos
                </DropdownMenuItem>

                <DropdownMenuItem
                    onSelect={(e) => {
                        e.preventDefault();
                        handleDelete();
                    }}
                    className="text-red-600"
                    disabled={!can('seguridad.roles.eliminar')}
                >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Eliminar
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
