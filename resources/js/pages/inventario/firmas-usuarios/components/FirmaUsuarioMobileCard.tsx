import { PenTool, Pencil, Power, Trash2 } from 'lucide-react';
import { FirmaUsuario, UsuarioDisponible } from '../types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { router } from '@inertiajs/react';
import { useConfirmStore } from '@/stores/useConfirmStore';
import inventario from '@/routes/inventario';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import FirmaUsuarioFormDialog from './FirmaUsuarioFormDialog';

interface Props {
    firma: FirmaUsuario;
    onUpdate?: () => void;
}

export function FirmaUsuarioMobileCard({ firma, onUpdate }: Props) {
    const [editOpen, setEditOpen] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const handleToggleEstado = () => {
        confirm({
            icon: firma.activo ? 'warning' : 'info',
            title: firma.activo ? 'Desactivar firma' : 'Activar firma',
            message: `¿Estás seguro de ${firma.activo ? 'desactivar' : 'activar'} la firma de "${firma.nombre_mostrar}"?`,
            onConfirm: () =>
                router.patch(
                    inventario.firmasUsuarios.cambiarEstado(firma.id).url,
                    {},
                    { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
                ),
        });
    };

    const handleEliminar = () => {
        confirm({
            icon: 'warning',
            title: 'Enviar a papelera',
            message: `¿Enviar la firma de "${firma.nombre_mostrar}" a la papelera?`,
            onConfirm: () =>
                router.delete(inventario.firmasUsuarios.destroy(firma.id).url, {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: () => onUpdate?.(),
                }),
        });
    };

    return (
        <>
            <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <PenTool className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate text-sm font-semibold">{firma.nombre_mostrar}</h4>
                        <Badge
                            variant={firma.activo ? 'default' : 'secondary'}
                            className={cn(
                                'shrink-0 border',
                                firma.activo
                                    ? 'border-emerald-200 bg-emerald-100 text-emerald-700'
                                    : 'border-slate-200 bg-slate-100 text-slate-600'
                            )}
                        >
                            {firma.activo ? 'Activo' : 'Inactivo'}
                        </Badge>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {firma.cargo ?? 'Sin cargo'}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                        {firma.user?.email ?? '—'}
                    </p>
                </div>
            </div>

            {/* Vista previa de la firma */}
            {firma.url && (
                <div className="mt-3 rounded-md border bg-white p-2">
                    <img
                        src={firma.url}
                        alt="Firma"
                        className="h-16 mx-auto object-contain"
                    />
                </div>
            )}

            <div className="mt-3 flex gap-2">
                {can('inventario.firmas-usuarios.editar') && (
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
                {can('inventario.firmas-usuarios.cambiar-estado') && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 flex-1"
                        onClick={handleToggleEstado}
                    >
                        <Power className="mr-1 h-3 w-3" />
                        {firma.activo ? 'Desactivar' : 'Activar'}
                    </Button>
                )}
                {can('inventario.firmas-usuarios.eliminar') && (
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
            </div>

            <FirmaUsuarioFormDialog
                open={editOpen}
                onOpenChange={setEditOpen}
                firma={firma}
                onSuccess={() => onUpdate?.()}
            />
        </>
    );
}