// resources/js/pages/inventario/tipoActivos/trashed/components/TrashedCard.tsx
import { Tag, RotateCw, Trash2 } from 'lucide-react';
import { TipoActivo } from '../../types/types';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { router } from '@inertiajs/react';
import { useConfirmStore } from '@/stores/useConfirmStore';
import inventario from '@/routes/inventario';

export function TrashedCard({ tipoActivo, onUpdate }: { tipoActivo: TipoActivo; onUpdate?: () => void }) {
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const handleRestore = () => {
        confirm({
            icon: 'info',
            title: 'Restaurar tipo de activo',
            message: `¿Estás seguro de restaurar "${tipoActivo.nombre}"?`,
            onConfirm: () => router.patch(
                inventario.tipoActivos.restaurar(tipoActivo.id),
                {},
                { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
            ),
        });
    };

    const handleForceDelete = () => {
        confirm({
            icon: 'error',
            title: 'Eliminar definitivamente',
            message: `¿Estás seguro de eliminar definitivamente "${tipoActivo.nombre}"? Esta acción no se puede deshacer.`,
            onConfirm: () => router.delete(
                inventario.tipoActivos.eliminarDefinitivo(tipoActivo.id),
                { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
            ),
        });
    };

    return (
        <div className="flex items-center gap-3">
            <div className="flex-shrink-0">
                <Tag className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold text-sm truncate">{tipoActivo.nombre}</h4>
                    <span className="text-xs text-muted-foreground">{tipoActivo.abreviatura}</span>
                </div>
                <p className="text-muted-foreground text-xs truncate">
                    Eliminado: {new Date(tipoActivo.deleted_at || '').toLocaleString('es-PE')} por @{tipoActivo.eliminador?.name || 'Sistema'}
                </p>
                {tipoActivo.descripcion && (
                    <p className="text-xs text-muted-foreground truncate mt-1">{tipoActivo.descripcion}</p>
                )}
            </div>
            <div className="flex gap-1 flex-shrink-0">
                {can('inventario.tipo-activos.restaurar') && (
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={handleRestore}>
                        <RotateCw className="h-4 w-4" />
                    </Button>
                )}
                {can('inventario.tipo-activos.eliminar-definitivo') && (
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0 text-red-600" onClick={handleForceDelete}>
                        <Trash2 className="h-4 w-4" />
                    </Button>
                )}
            </div>
        </div>
    );
}