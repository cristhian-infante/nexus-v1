// resources/js/pages/seguridad/usuarios/components/UsuarioMobileCard.tsx

import { useState } from 'react';
import { router } from '@inertiajs/react';
import {
    User as UserIcon,
    Mail,
    Pencil,
    Power,
    Trash2,
    Shield,
    Eye,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { useConfirmStore } from '@/stores/useConfirmStore';
import seguridad from '@/routes/seguridad';
import { Usuario, Role, SelectOption } from '../types';
import UsuarioFormDialog from './Dialogs/UsuarioFormDialog';

interface Props {
    usuario: Usuario;
    roles: Role[];
    empresas: SelectOption[];
    sedes: SelectOption[];
    cargos: SelectOption[];
    onUpdate?: () => void;
}

export function UsuarioMobileCard({
    usuario,
    roles,
    empresas,
    sedes,
    cargos,
    onUpdate,
}: Props) {
    const [editOpen, setEditOpen] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    // ✅ Ir al detalle
    const handleView = () => {
        router.visit(seguridad.usuarios.show(usuario.id));
    };

    const handleToggleEstado = () => {
        confirm({
            icon: usuario.estado ? 'warning' : 'info',
            title: usuario.estado ? 'Desactivar usuario' : 'Activar usuario',
            message: `¿Estás seguro de ${usuario.estado ? 'desactivar' : 'activar'} a "${usuario.name}"?`,
            onConfirm: () =>
                router.patch(
                    seguridad.usuarios.cambiarEstado(usuario.id),
                    {},
                    { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
                ),
        });
    };

    const handleEliminar = () => {
        confirm({
            icon: 'warning',
            title: 'Eliminar usuario',
            message: `¿Enviar a "${usuario.name}" a la papelera?`,
            onConfirm: () =>
                router.delete(seguridad.usuarios.destroy(usuario.id), {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: () => onUpdate?.(),
                }),
        });
    };

    return (
        <>
            {/* Cabecera (clickeable para ver detalle) */}
            <div
                className="flex items-start gap-3 cursor-pointer -m-1 p-1 rounded-md hover:bg-muted/40 transition-colors"
                onClick={handleView}
            >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <UserIcon className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate text-sm font-semibold">
                            {usuario.name}
                        </h4>
                        <Badge
                            variant={usuario.estado ? 'default' : 'destructive'}
                            className="shrink-0"
                        >
                            {usuario.estado ? 'Activo' : 'Inactivo'}
                        </Badge>
                    </div>

                    <p className="mt-0.5 inline-flex items-center gap-1 truncate text-xs text-muted-foreground">
                        <Mail className="size-3 shrink-0" />
                        {usuario.email}
                    </p>

                    {/* Roles resumidos */}
                    {usuario.roles && usuario.roles.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap items-center gap-1">
                            <Shield className="size-3 text-muted-foreground" />
                            {usuario.roles.slice(0, 2).map((role) => (
                                <Badge
                                    key={role.id}
                                    variant="secondary"
                                    className="text-[10px] py-0 h-4"
                                >
                                    {role.label ?? role.name}
                                </Badge>
                            ))}
                            {usuario.roles.length > 2 && (
                                <Badge variant="secondary" className="text-[10px] py-0 h-4">
                                    +{usuario.roles.length - 2}
                                </Badge>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Acciones */}
            <div className="mt-3 flex gap-2">
                {/* ✅ Botón Ver — siempre visible */}
                <Button
                    variant="outline"
                    size="sm"
                    className="h-8 flex-1"
                    onClick={handleView}
                >
                    <Eye className="mr-1 h-3 w-3" />
                    Ver
                </Button>

                {usuario.estado ? (
                    <>
                        {can('seguridad.usuarios.editar') && (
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
                        {can('seguridad.usuarios.cambiar-estado') && (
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
                        {can('seguridad.usuarios.cambiar-estado') && (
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
                        {can('seguridad.usuarios.eliminar') && (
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

            <UsuarioFormDialog
                open={editOpen}
                onOpenChange={setEditOpen}
                usuario={usuario}
                roles={roles}
                empresas={empresas}
                sedes={sedes}
                cargos={cargos}
                onSuccess={() => onUpdate?.()}
            />
        </>
    );
}