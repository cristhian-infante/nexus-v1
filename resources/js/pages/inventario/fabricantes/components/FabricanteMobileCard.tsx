// resources/js/pages/inventario/fabricantes/components/FabricanteMobileCard.tsx

import { Factory, Pencil, Power, Trash2 } from 'lucide-react';
import { Fabricante } from '../types/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { router } from '@inertiajs/react';
import { useConfirmStore } from '@/stores/useConfirmStore';
import inventario from '@/routes/inventario';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import FabricanteFormDialog from './FabricanteFormDialog';

interface Props {
    fabricante: Fabricante;
    onUpdate?: () => void;
}

export function FabricanteMobileCard({ fabricante, onUpdate }: Props) {
    const [editOpen, setEditOpen] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();
    const isActive = fabricante.estado;

    const handleToggleEstado = () => {
        confirm({
            icon: isActive ? 'warning' : 'info',
            title: isActive ? 'Desactivar fabricante' : 'Activar fabricante',
            message: `¿Estás seguro de ${isActive ? 'desactivar' : 'activar'} "${fabricante.nombre}"?`,
            onConfirm: () =>
                router.patch(
                    inventario.fabricantes.cambiarEstado(fabricante.id),
                    {},
                    {
                        preserveScroll: true,
                        preserveState: true,
                        onSuccess: () => onUpdate?.(),
                    }
                ),
        });
    };

    const handleEliminar = () => {
        confirm({
            icon: 'warning',
            title: 'Eliminar fabricante',
            message: `¿Estás seguro de eliminar "${fabricante.nombre}"?`,
            onConfirm: () =>
                router.delete(inventario.fabricantes.destroy(fabricante.id), {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: () => onUpdate?.(),
                }),
        });
    };

    return (
        <>
            {/* Cabecera */}
            <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Factory className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate text-sm font-semibold">
                            {fabricante.nombre}
                        </h4>
                        <Badge
                            variant={isActive ? 'default' : 'secondary'}
                            className={cn(
                                'shrink-0 border',
                                isActive
                                    ? 'border-emerald-200 bg-emerald-100 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400'
                                    : 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                            )}
                        >
                            {isActive ? 'Activo' : 'Inactivo'}
                        </Badge>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {fabricante.tipo_activos?.map((t) => t.nombre).join(', ') || 'Sin tipos de activos'}
                    </p>
                </div>
            </div>

            {/* Acciones */}
            <div className="mt-3 flex gap-2">
                {isActive ? (
                    <>
                        {can('inventario.fabricantes.editar') && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8 flex-1"
                                onClick={() => setEditOpen(true)}
                            >
                                <Pencil className="mr-1 h-3 w-3" />
                                Editar
                            </Button>
                        )}
                        {can('inventario.fabricantes.editar') && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8 flex-1 text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
                                onClick={handleToggleEstado}
                            >
                                <Power className="mr-1 h-3 w-3" />
                                Desactivar
                            </Button>
                        )}
                    </>
                ) : (
                    <>
                        {can('inventario.fabricantes.editar') && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8 flex-1 text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                                onClick={handleToggleEstado}
                            >
                                <Power className="mr-1 h-3 w-3" />
                                Activar
                            </Button>
                        )}
                        {can('inventario.fabricantes.eliminar') && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8 flex-1 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                                onClick={handleEliminar}
                            >
                                <Trash2 className="mr-1 h-3 w-3" />
                                Eliminar
                            </Button>
                        )}
                    </>
                )}
            </div>

            <FabricanteFormDialog
                open={editOpen}
                onOpenChange={setEditOpen}
                fabricante={fabricante}
                onSuccess={() => onUpdate?.()}
            />
        </>
    );
}