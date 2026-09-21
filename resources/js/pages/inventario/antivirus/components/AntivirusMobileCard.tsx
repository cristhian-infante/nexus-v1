// resources/js/pages/inventario/antivirus/components/AntivirusMobileCard.tsx

import { useState } from 'react';
import { Shield, Pencil, Power, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { router } from '@inertiajs/react';
import { useConfirmStore } from '@/stores/useConfirmStore';
import inventario from '@/routes/inventario';
import { Antivirus } from '../types';
import AntivirusFormDialog from './AntivirusFormDialog';

interface Props {
    antivirus: Antivirus;
    onUpdate?: () => void;
}

export function AntivirusMobileCard({ antivirus, onUpdate }: Props) {
    const [editOpen, setEditOpen] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const isActive = antivirus.estado;

    const handleToggleEstado = () => {
        confirm({
            icon: isActive ? 'warning' : 'info',
            title: isActive ? 'Desactivar Antivirus' : 'Activar Antivirus',
            message: `¿Estás seguro de ${isActive ? 'desactivar' : 'activar'} "${antivirus.nombre}"?`,
            onConfirm: () =>
                router.patch(
                    inventario.antivirus.cambiarEstado(antivirus.id),
                    {},
                    { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
                ),
        });
    };

    const handleEliminar = () => {
        confirm({
            icon: 'warning',
            title: 'Eliminar Antivirus',
            message: `¿Estás seguro de eliminar "${antivirus.nombre}"?`,
            onConfirm: () =>
                router.delete(inventario.antivirus.destroy(antivirus.id), {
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
                    <Shield className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate text-sm font-semibold">
                            {antivirus.nombre}
                        </h4>
                        <Badge
                            variant={isActive ? 'default' : 'destructive'}
                            className="shrink-0"
                        >
                            {isActive ? 'Activo' : 'Inactivo'}
                        </Badge>
                    </div>

                    {antivirus.version && (
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            Versión: <span className="font-medium">{antivirus.version}</span>
                        </p>
                    )}
                </div>
            </div>

            {/* Acciones */}
            <div className="mt-3 flex gap-2">
                {isActive ? (
                    <>
                        {can('inventario.antivirus.editar') && (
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
                        {can('inventario.antivirus.editar') && (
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
                        {can('inventario.antivirus.editar') && (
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
                        {can('inventario.antivirus.eliminar') && (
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

            <AntivirusFormDialog
                open={editOpen}
                onOpenChange={setEditOpen}
                antivirus={antivirus}
                onSuccess={() => onUpdate?.()}
            />
        </>
    );
}