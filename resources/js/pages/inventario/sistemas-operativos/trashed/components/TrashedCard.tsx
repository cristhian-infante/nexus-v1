// resources/js/pages/inventario/sistemas-operativos/trashed/components/TrashedCard.tsx

import { Monitor, RotateCw, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { router } from '@inertiajs/react';
import { useConfirmStore } from '@/stores/useConfirmStore';
import inventario from '@/routes/inventario';
import { SistemaOperativo } from '../../types/types';

interface Props {
    sistemaOperativo: SistemaOperativo;
    onUpdate?: () => void;
}

export function TrashedCard({ sistemaOperativo, onUpdate }: Props) {
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const handleRestore = () => {
        confirm({
            icon: 'info',
            title: 'Restaurar Sistema Operativo',
            message: `¿Estás seguro de restaurar "${sistemaOperativo.nombre}"?`,
            onConfirm: () =>
                router.patch(
                    inventario.sistemasOperativos.restaurar(sistemaOperativo.id),
                    {},
                    { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
                ),
        });
    };

    const handleForceDelete = () => {
        confirm({
            icon: 'error',
            title: 'Eliminar definitivamente',
            message: `¿Estás seguro de eliminar definitivamente "${sistemaOperativo.nombre}"? Esta acción no se puede deshacer.`,
            onConfirm: () =>
                router.delete(
                    inventario.sistemasOperativos.eliminarDefinitivo(sistemaOperativo.id),
                    { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
                ),
        });
    };

    return (
        <div className="flex items-center gap-3">
            <div className="flex-shrink-0 flex size-9 items-center justify-center rounded-md bg-rose-100 text-rose-700">
                <Monitor className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm truncate">
                    {sistemaOperativo.nombre_mostrar || sistemaOperativo.nombre}
                </h4>
                <p className="text-muted-foreground text-xs truncate">
                    Eliminado: {new Date(sistemaOperativo.deleted_at || '').toLocaleString('es-PE')} por @
                    {sistemaOperativo.eliminador?.name || 'Sistema'}
                </p>
            </div>
            <div className="flex gap-1 flex-shrink-0">
                {can('inventario.sistemas-operativos.restaurar') && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={handleRestore}
                    >
                        <RotateCw className="h-4 w-4" />
                    </Button>
                )}
                {can('inventario.sistemas-operativos.eliminar-definitivo') && (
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