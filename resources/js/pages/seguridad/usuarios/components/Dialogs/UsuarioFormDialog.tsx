// resources/js/pages/seguridad/usuarios/components/Dialogs/UsuarioFormDialog.tsx

import { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import seguridad from '@/routes/seguridad';
import { Usuario, Role, SelectOption } from '../../types';
import { AccesoSection } from './AccesoSection';
import { PersonaSection } from './PersonaSection';
import { RolesSection } from './RolesSection';

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    usuario?: Usuario | null;
    roles: Role[];
    empresas: SelectOption[];
    sedes: SelectOption[];
    cargos: SelectOption[];
    onSuccess?: () => void;
}

export default function UsuarioFormDialog({
    open,
    onOpenChange,
    usuario = null,
    roles = [],
    empresas = [],
    sedes = [],
    cargos = [],
    onSuccess,
}: Props) {
    const isEditing = !!usuario;

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        name: usuario?.name ?? '',
        email: usuario?.email ?? '',
        password: '',
        password_confirmation: '',
        estado: usuario?.estado ?? true,
        must_change_password: usuario?.must_change_password ?? false,
        roles: usuario?.roles?.map((r) => r.id) ?? [],

        tipo_documento: usuario?.persona?.tipo_documento ?? '',
        numero_documento: usuario?.persona?.numero_documento ?? '',
        nombres: usuario?.persona?.nombres ?? '',
        apellidos: usuario?.persona?.apellidos ?? '',
        empresa_id: usuario?.persona?.empresa_id ? String(usuario.persona.empresa_id) : '',
        sede_id: usuario?.persona?.sede_id ? String(usuario.persona.sede_id) : '',
        cargo_id: usuario?.persona?.cargo_id ? String(usuario.persona.cargo_id) : '',
        departamento: usuario?.persona?.departamento ?? '',
        ciudad: usuario?.persona?.ciudad ?? '',
        pais: usuario?.persona?.pais ?? '',
    });

    useEffect(() => {
        if (open) {
            if (usuario) {
                setData({
                    name: usuario.name,
                    email: usuario.email,
                    password: '',
                    password_confirmation: '',
                    estado: usuario.estado,
                    must_change_password: usuario.must_change_password,
                    roles: usuario.roles?.map((r) => r.id) ?? [],
                    tipo_documento: usuario.persona?.tipo_documento ?? '',
                    numero_documento: usuario.persona?.numero_documento ?? '',
                    nombres: usuario.persona?.nombres ?? '',
                    apellidos: usuario.persona?.apellidos ?? '',
                    empresa_id: usuario.persona?.empresa_id ? String(usuario.persona.empresa_id) : '',
                    sede_id: usuario.persona?.sede_id ? String(usuario.persona.sede_id) : '',
                    cargo_id: usuario.persona?.cargo_id ? String(usuario.persona.cargo_id) : '',
                    departamento: usuario.persona?.departamento ?? '',
                    ciudad: usuario.persona?.ciudad ?? '',
                    pais: usuario.persona?.pais ?? '',
                });
            } else {
                reset();
            }
            clearErrors();
        }
    }, [open, usuario]);

    const toggleRole = (id: number) => {
        const current = data.roles || [];
        const next = current.includes(id)
            ? current.filter((r) => r !== id)
            : [...current, id];
        setData('roles', next);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const options = {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                onOpenChange(false);
                onSuccess?.();
            },
        };

        if (isEditing && usuario) {
            put(seguridad.usuarios.update.url(usuario.id), options);
        } else {
            post(seguridad.usuarios.store.url(), options);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[720px] max-h-[90vh] p-0 flex flex-col">
                <div className="px-6 pt-6 pb-4 border-b">
                    <DialogHeader>
                        <DialogTitle>
                            {isEditing ? 'Editar Usuario' : 'Nuevo Usuario'}
                        </DialogTitle>
                        <DialogDescription>
                            {isEditing
                                ? 'Actualiza los datos del usuario.'
                                : 'El correo será el mismo para el usuario y su persona.'}
                        </DialogDescription>
                    </DialogHeader>
                </div>

                <form onSubmit={handleSubmit} className="px-6 py-5 overflow-y-auto flex-1 space-y-6">
                    <AccesoSection
                        data={data}
                        setData={setData}
                        errors={errors as Record<string, string>}
                        isEditing={isEditing}
                    />

                    <PersonaSection
                        data={data}
                        setData={setData}
                        errors={errors as Record<string, string>}
                        empresas={empresas}
                        sedes={sedes}
                        cargos={cargos}
                    />

                    <RolesSection
                        selectedRoles={data.roles}
                        onToggle={toggleRole}
                        roles={roles}
                        error={errors.roles as string | undefined}
                        disabled={processing}
                    />
                </form>

                <div className="px-6 py-4 border-t bg-background flex justify-end gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={processing}
                    >
                        Cancelar
                    </Button>
                    <Button type="submit" disabled={processing} onClick={handleSubmit}>
                        {processing ? (
                            <>
                                <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                {isEditing ? 'Actualizando...' : 'Creando...'}
                            </>
                        ) : (
                            isEditing ? 'Actualizar' : 'Crear'
                        )}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}