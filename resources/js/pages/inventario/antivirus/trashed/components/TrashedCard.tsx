// resources/js/pages/inventario/antivirus/trashed/components/TrashedCard.tsx

import { Shield, RotateCw, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { router } from '@inertiajs/react';
import { useConfirmStore } from '@/stores/useConfirmStore';
import inventario from '@/routes/inventario';
import { Antivirus } from '../../types';

interface Props {
    antivirus: Antivirus;
    onUpdate?: () => void;
}

export function TrashedCard({ antivirus, onUpdate }: Props) {
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const handleRestore = () => {
        confirm({
            icon: 'info',
            title: 'Restaurar Antivirus',
            message: `¿Estás seguro de restaurar "${antivirus.nombre}"?`,
            onConfirm: () =>
                router.patch(
                    inventario.antivirus.restaurar(antivirus.id),
                    {},
                    { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
                ),
        });
    };

    const handleForceDelete = () => {
        confirm({
            icon: 'error',
            title: 'Eliminar definitivamente',
            message: `¿Estás seguro de eliminar definitivamente "${antivirus.nombre}"? Esta acción no se puede deshacer.`,
            onConfirm: () =>
                router.delete(
                    inventario.antivirus.eliminarDefinitivo(antivirus.id),
                    { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
                ),
        });
    };

    return (
        <div className="flex items-center gap-3">
            <div className="flex-shrink-0 flex size-9 items-center justify-center rounded-md bg-rose-100 text-rose-700">
                <Shield className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm truncate">
                    {antivirus.nombre}
                </h4>
                <p className="text-muted-foreground text-xs truncate">
                    Eliminado: {new Date(antivirus.deleted_at || '').toLocaleString('es-PE')} por @
                    {antivirus.eliminador?.name || 'Sistema'}
                </p>
            </div>
            <div className="flex gap-1 flex-shrink-0">
                {can('inventario.antivirus.restaurar') && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={handleRestore}
                    >
                        <RotateCw className="h-4 w-4" />
                    </Button>
                )}
                {can('inventario.antivirus.eliminar-definitivo') && (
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