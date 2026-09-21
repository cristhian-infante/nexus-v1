// resources/js/pages/seguridad/usuarios/components/trashed/TrashedCard.tsx

import { User as UserIcon, RotateCw, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { router } from '@inertiajs/react';
import { useConfirmStore } from '@/stores/useConfirmStore';
import seguridad from '@/routes/seguridad';
import { Usuario } from '../../types';

interface Props {
    usuario: Usuario;
    onUpdate?: () => void;
}

export function TrashedCard({ usuario, onUpdate }: Props) {
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const handleRestore = () => {
        confirm({
            icon: 'info',
            title: 'Restaurar usuario',
            message: `¿Estás seguro de restaurar a "${usuario.name}"?`,
            onConfirm: () =>
                router.patch(
                    seguridad.usuarios.restaurar(usuario.id),
                    {},
                    { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
                ),
        });
    };

    const handleForceDelete = () => {
        confirm({
            icon: 'error',
            title: 'Eliminar definitivamente',
            message: `¿Estás seguro de eliminar definitivamente a "${usuario.name}"? Esta acción no se puede deshacer.`,
            onConfirm: () =>
                router.delete(
                    seguridad.usuarios.eliminarDefinitivo(usuario.id),
                    { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
                ),
        });
    };

    return (
        <div className="flex items-center gap-3">
            <div className="flex-shrink-0 flex size-9 items-center justify-center rounded-md bg-rose-100 text-rose-700">
                <UserIcon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold text-sm truncate">{usuario.name}</h4>
                </div>
                <p className="text-muted-foreground text-xs truncate">
                    Eliminado por @{usuario.eliminador?.name || 'Sistema'}
                </p>
            </div>
            <div className="flex gap-1 flex-shrink-0">
                {can('seguridad.usuarios.restaurar') && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={handleRestore}
                    >
                        <RotateCw className="h-4 w-4" />
                    </Button>
                )}
                {can('seguridad.usuarios.eliminar-definitivo') && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0 text-red-600"
                        onClick={handleForceDelete}
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                )}
            </div>
        </div>
    );
}