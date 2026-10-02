// resources/js/pages/seguridad/usuarios/Show.tsx

import { useState } from "react";
import { Head, Link } from "@inertiajs/react";
import { dashboard } from "@/routes";
import seguridad from "@/routes/seguridad";
import { ArrowLeft, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePermissions } from "@/hooks/use-permissions";
import { Usuario } from "./types";
import UsuarioFormDialog from "./components/Dialogs/UsuarioFormDialog";

// Cards
import { UsuarioHeader } from "./components/show/UsuarioHeader";
import { DatosAccesoCard } from "./components/show/DatosAccesoCard";
import { PersonaCard } from "./components/show/PersonaCard";
import { RolesCard } from "./components/show/RolesCard";
import { AuditoriaCard } from "./components/show/AuditoriaCard";

interface Props {
    usuario: Usuario;
    // Catálogos del formulario: solo llegan si se puede editar
    roles?: React.ComponentProps<typeof UsuarioFormDialog>['roles'];
    empresas?: React.ComponentProps<typeof UsuarioFormDialog>['empresas'];
    sedes?: React.ComponentProps<typeof UsuarioFormDialog>['sedes'];
    cargos?: React.ComponentProps<typeof UsuarioFormDialog>['cargos'];
}

export default function UsuarioShow({ usuario, roles = [], empresas = [], sedes = [], cargos = [] }: Props) {
    const { can } = usePermissions();
    const puedeEditar = can('seguridad.usuarios.editar');
    // /seguridad/usuarios/{id}/edit llega aquí con ?editar=1 y abre el formulario
    const [editando, setEditando] = useState(
        () => puedeEditar && typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('editar'),
    );

    return (
        <>
            <Head title={`Usuario ${usuario.name}`} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                {/* Barra de acciones */}
                <div className="flex items-center justify-between">
                    <Link href={seguridad.usuarios.index()}>
                        <Button variant="ghost" size="sm">
                            <ArrowLeft className="mr-2 size-4" />
                            Volver
                        </Button>
                    </Link>

                    {puedeEditar && (
                        <Button size="sm" onClick={() => setEditando(true)}>
                            <Pencil className="mr-2 size-4" />
                            Editar
                        </Button>
                    )}
                </div>

                {/* Header con info clave */}
                <UsuarioHeader usuario={usuario} />

                {/* Grid de cards */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                    <DatosAccesoCard usuario={usuario} />
                    <AuditoriaCard usuario={usuario} />
                </div>

                {usuario.persona && (
                    <PersonaCard persona={usuario.persona} />
                )}

                <RolesCard roles={usuario.roles ?? []} />
            </div>

            {puedeEditar && (
                <UsuarioFormDialog
                    open={editando}
                    onOpenChange={setEditando}
                    usuario={usuario}
                    roles={roles}
                    empresas={empresas}
                    sedes={sedes}
                    cargos={cargos}
                />
            )}
        </>
    );
}

UsuarioShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Seguridad', href: '#' },
        { title: 'Usuarios', href: seguridad.usuarios.index() },
        { title: 'Ver' },
    ],
};