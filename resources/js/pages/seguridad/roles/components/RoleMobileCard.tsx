// resources/js/pages/seguridad/roles/components/RoleMobileCard.tsx

import { useState } from 'react';
import { ShieldCheck, Users, Pencil, Trash2, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { router } from '@inertiajs/react';
import { useConfirmStore } from '@/stores/useConfirmStore';
import seguridad from '@/routes/seguridad';
import { Role } from '../types';

interface Props {
    role: Role;
    onEdit: (role: Role) => void;
    onUpdate?: () => void;
}

// Mismo listado que en Actions.tsx
const ROLES_PROTEGIDOS = ['Super Admin', 'super-admin'];

export function RoleMobileCard({ role, onEdit, onUpdate }: Props) {
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const esProtegido = ROLES_PROTEGIDOS.includes(role.name);
    const totalPermisos = role.permissions_count ?? role.permissions?.length ?? 0;
    const totalUsuarios = role.users_count ?? 0;

    const handleDelete = () => {
        confirm({
            icon: 'warning',
            title: 'Eliminar rol',
            message:
                totalUsuarios > 0
                    ? `"${role.name}" está asignado a ${totalUsuarios} usuario(s) y dejarán de tener esos permisos. Esta acción no se puede deshacer. ¿Deseas continuar?`
                    : `¿Estás seguro de eliminar el rol "${role.name}"? Esta acción no se puede deshacer.`,
            onConfirm: () =>
                router.delete(seguridad.roles.destroy(role.id).url, {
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
                    <ShieldCheck className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate text-sm font-semibold">
                            {role.name}
                        </h4>

                        {esProtegido && (
                            <Badge
                                variant="outline"
                                className="shrink-0 gap-1 border-slate-200 bg-slate-50 text-slate-600 text-[10px]"
                            >
                                <Lock className="size-2.5" />
                                Sistema
                            </Badge>
                        )}
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <Badge
                            variant={totalPermisos > 0 ? 'default' : 'outline'}
                            className="font-normal"
                        >
                            {totalPermisos} {totalPermisos === 1 ? 'permiso' : 'permisos'}
                        </Badge>

                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                            <Users className="size-3" />
                            {totalUsuarios} {totalUsuarios === 1 ? 'usuario' : 'usuarios'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Acciones */}
            <div className="mt-3 flex gap-2">
                {esProtegido ? (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 flex-1"
                        disabled
                        title="Rol del sistema, no editable"
                    >
                        <Lock className="mr-1 h-3 w-3" />
                        Rol protegido
                    </Button>
                ) : (
                    <>
                        {can('seguridad.roles.editar') && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8 flex-1"
                                onClick={() => onEdit(role)}
                            >
                                <Pencil className="mr-1 h-3 w-3" />
                                Editar permisos
                            </Button>
                        )}
                        {can('seguridad.roles.eliminar') && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8 flex-1 text-red-600"
                                onClick={handleDelete}
                            >
                                <Trash2 className="mr-1 h-3 w-3" />
                                Eliminar
                            </Button>
                        )}
                    </>
                )}
            </div>
        </>
    );
}