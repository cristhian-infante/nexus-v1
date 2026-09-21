// resources/js/pages/inventario/modelos/trashed/components/TrashedCard.tsx
import { RotateCw, Trash2, Tag, Laptop, Monitor, HardDrive, Package, Server } from 'lucide-react';
import { Modelo } from '../../types';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { router } from '@inertiajs/react';
import { useConfirmStore } from '@/stores/useConfirmStore';
import inventario from '@/routes/inventario';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface TrashedCardProps {
    modelo: Modelo;
    onUpdate?: () => void;
}

export function TrashedCard({ modelo, onUpdate }: TrashedCardProps) {
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    // Obtener el nombre del fabricante
    const fabricanteNombre = modelo.fabricante?.nombre || 'Sin fabricante';
    const tipoActivoNombre = modelo.tipo_activo?.nombre || 'Sin tipo';

    // Función para obtener el icono según el tipo de activo
    const getIcon = (tipo: string) => {
        const tipoLower = tipo?.toLowerCase() || '';
        if (tipoLower.includes('laptop') || tipoLower.includes('portatil'))
            return <Laptop className="h-5 w-5" />;
        if (tipoLower.includes('pc') || tipoLower.includes('computadora') || tipoLower.includes('equipo'))
            return <Monitor className="h-5 w-5" />;
        if (tipoLower.includes('impresora'))
            return <HardDrive className="h-5 w-5" />;
        if (tipoLower.includes('servidor'))
            return <Server className="h-5 w-5" />;
        if (tipoLower.includes('accesorio'))
            return <Package className="h-5 w-5" />;
        return <Tag className="h-5 w-5" />;
    };

    const handleRestore = () => {
        confirm({
            icon: 'info',
            title: 'Restaurar modelo',
            message: `¿Estás seguro de restaurar "${modelo.nombre}"?`,
            onConfirm: () => router.patch(
                inventario.modelos.restaurar(modelo.id),
                {},
                {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: () => onUpdate?.()
                }
            ),
        });
    };

    const handleForceDelete = () => {
        confirm({
            icon: 'error',
            title: 'Eliminar definitivamente',
            message: `¿Estás seguro de eliminar definitivamente "${modelo.nombre}"? Esta acción no se puede deshacer.`,
            onConfirm: () => router.delete(
                inventario.modelos.eliminarDefinitivo(modelo.id),
                {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: () => onUpdate?.()
                }
            ),
        });
    };

    // Verificar si tiene especificaciones
    const hasEspecificaciones = modelo.cpu || modelo.ram_gb || modelo.disco_duro_gb || modelo.ssd_gb;

    return (
        <div className="flex flex-col gap-3">
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className={cn(
                    "p-2 rounded-lg flex-shrink-0",
                    "bg-red-100"
                )}>
                    <div className="text-red-600">
                        {getIcon(tipoActivoNombre)}
                    </div>
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                        <h4 className="font-semibold text-sm truncate">
                            {modelo.nombre || 'Sin nombre'}
                        </h4>
                        <Badge
                            variant="outline"
                            className="bg-red-100 text-red-700 border-red-200 flex-shrink-0"
                        >
                            Eliminado
                        </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                        {fabricanteNombre} • {tipoActivoNombre}
                    </p>
                </div>
            </div>

            {/* Especificaciones resumidas */}
            {hasEspecificaciones && (
                <div className="flex flex-wrap gap-1.5">
                    {modelo.cpu && (
                        <span className="text-xs bg-muted/50 px-2 py-0.5 rounded">
                            {modelo.cpu}
                        </span>
                    )}
                    {modelo.ram_gb && (
                        <span className="text-xs bg-muted/50 px-2 py-0.5 rounded">
                            {modelo.ram_gb} GB RAM
                        </span>
                    )}
                    {modelo.disco_duro_gb && (
                        <span className="text-xs bg-muted/50 px-2 py-0.5 rounded">
                            HDD {modelo.disco_duro_gb}GB
                        </span>
                    )}
                    {modelo.ssd_gb && (
                        <span className="text-xs bg-muted/50 px-2 py-0.5 rounded">
                            SSD {modelo.ssd_gb}GB
                        </span>
                    )}
                </div>
            )}

            {/* Fecha de eliminación */}
            <p className="text-xs text-muted-foreground">
                Eliminado: {new Date(modelo.deleted_at || '').toLocaleString('es-PE')}
                {modelo.eliminador?.name && ` por @${modelo.eliminador.name}`}
            </p>

            {/* Acciones */}
            <div className="flex gap-2 mt-1">
                {can('inventario.modelos.restaurar') && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-9 flex-1 gap-1.5 text-sm font-medium text-green-600 hover:text-green-700 hover:bg-green-50 border-green-200"
                        onClick={handleRestore}
                    >
                        <RotateCw className="h-4 w-4" />
                        Restaurar
                    </Button>
                )}
                {can('inventario.modelos.eliminar-definitivo') && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-9 flex-1 gap-1.5 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                        onClick={handleForceDelete}
                    >
                        <Trash2 className="h-4 w-4" />
                        Eliminar definitivamente
                    </Button>
                )}
            </div>
        </div>
    );
}