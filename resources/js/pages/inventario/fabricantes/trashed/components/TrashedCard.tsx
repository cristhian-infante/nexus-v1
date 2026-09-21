// resources/js/pages/inventario/fabricantes/trashed/components/TrashedCard.tsx
import { Factory, RotateCw, Trash2 } from 'lucide-react';
import { Fabricante } from '../../types/types';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { router } from '@inertiajs/react';
import { useConfirmStore } from '@/stores/useConfirmStore';
import inventario from '@/routes/inventario';

export function TrashedCard({ fabricante, onUpdate }: { fabricante: Fabricante; onUpdate?: () => void }) {
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const handleRestore = () => {
        confirm({
            icon: 'info',
            title: 'Restaurar fabricante',
            message: `¿Estás seguro de restaurar "${fabricante.nombre}"?`,
            onConfirm: () => router.patch(
                inventario.fabricantes.restaurar(fabricante.id),
                {},
                { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
            ),
        });
    };

    const handleForceDelete = () => {
        confirm({
            icon: 'error',
            title: 'Eliminar definitivamente',
            message: `¿Estás seguro de eliminar definitivamente "${fabricante.nombre}"? Esta acción no se puede deshacer.`,
            onConfirm: () => router.delete(
                inventario.fabricantes.eliminarDefinitivo(fabricante.id),
                { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
            ),
        });
    };

    return (
        <div className="flex items-center gap-3">
            <div className="flex-shrink-0">
                <Factory className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold text-sm truncate">{fabricante.nombre}</h4>
                </div>
                <p className="text-muted-foreground text-xs truncate">
                    Eliminado: {new Date(fabricante.deleted_at || '').toLocaleString('es-PE')} por @{fabricante.eliminador?.name || 'Sistema'}
                </p>
            </div>
            <div className="flex gap-1 flex-shrink-0">
                {can('inventario.fabricantes.restaurar') && (
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={handleRestore}>
                        <RotateCw className="h-4 w-4" />
                    </Button>
                )}
                {can('inventario.fabricantes.eliminar-definitivo') && (
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0 text-red-600" onClick={handleForceDelete}>
                        <Trash2 className="h-4 w-4" />
                    </Button>
                )}
            </div>
        </div>
    );
}