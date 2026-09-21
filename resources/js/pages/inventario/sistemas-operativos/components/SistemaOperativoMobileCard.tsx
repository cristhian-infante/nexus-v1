// resources/js/pages/inventario/sistemas-operativos/components/SistemaOperativoMobileCard.tsx

import { useState } from 'react';
import { Monitor, Pencil, Power, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { router } from '@inertiajs/react';
import { useConfirmStore } from '@/stores/useConfirmStore';
import inventario from '@/routes/inventario';
import { SistemaOperativo } from '../types/types';
import SistemasOperativosFormDialog from './SistemasOperativosFormDialog';

interface Props {
    sistemaOperativo: SistemaOperativo;
    onUpdate?: () => void;
}

export function SistemaOperativoMobileCard({ sistemaOperativo, onUpdate }: Props) {
    const [editOpen, setEditOpen] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const isActive = sistemaOperativo.estado;

    const handleToggleEstado = () => {
        confirm({
            icon: isActive ? 'warning' : 'info',
            title: isActive ? 'Desactivar Sistema Operativo' : 'Activar Sistema Operativo',
            message: `¿Estás seguro de ${isActive ? 'desactivar' : 'activar'} "${sistemaOperativo.nombre_mostrar}"?`,
            onConfirm: () =>
                router.patch(
                    inventario.sistemasOperativos.cambiarEstado(sistemaOperativo.id),
                    {},
                    { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
                ),
        });
    };

    const handleEliminar = () => {
        confirm({
            icon: 'warning',
            title: 'Eliminar Sistema Operativo',
            message: `¿Estás seguro de eliminar "${sistemaOperativo.nombre}"?`,
            onConfirm: () =>
                router.delete(inventario.sistemasOperativos.destroy(sistemaOperativo.id), {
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
                    <Monitor className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate text-sm font-semibold">
                            {sistemaOperativo.nombre}
                        </h4>
                        <Badge
                            variant={isActive ? 'default' : 'destructive'}
                            className="shrink-0"
                        >
                            {isActive ? 'Activo' : 'Inactivo'}
                        </Badge>
                    </div>

                    {sistemaOperativo.version && (
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            Versión: <span className="font-medium">{sistemaOperativo.version}</span>
                        </p>
                    )}

                    {sistemaOperativo.descripcion && (
                        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                            {sistemaOperativo.descripcion}
                        </p>
                    )}
                </div>
            </div>

            {/* Acciones */}
            <div className="mt-3 flex gap-2">
                {isActive ? (
                    <>
                        {can('inventario.sistemas-operativos.editar') && (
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
                        {can('inventario.sistemas-operativos.editar') && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8 flex-1 text-yellow-600"
                                onClick={handleToggleEstado}
                            >
                                <Power className="mr-1 h-3 w-3" />
                                Desactivar
                            </Button>
                        )}
                    </>
                ) : (
                    <>
                        {can('inventario.sistemas-operativos.editar') && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8 flex-1 text-green-600"
                                onClick={handleToggleEstado}
                            >
                                <Power className="mr-1 h-3 w-3" />
                                Activar
                            </Button>
                        )}
                        {can('inventario.sistemas-operativos.eliminar') && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8 flex-1 text-red-600"
                                onClick={handleEliminar}
                            >
                                <Trash2 className="mr-1 h-3 w-3" />
                                Eliminar
                            </Button>
                        )}
                    </>
                )}
            </div>

            <SistemasOperativosFormDialog
                open={editOpen}
                onOpenChange={setEditOpen}
                sistemaOperativo={sistemaOperativo}
                onSuccess={() => onUpdate?.()}
            />
        </>
    );
}