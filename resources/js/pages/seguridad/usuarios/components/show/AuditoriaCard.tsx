// resources/js/pages/seguridad/usuarios/components/show/AuditoriaCard.tsx

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CardIcon } from "@/components/ui/card-icon";
import { Field } from "@/components/ui/field";
import {
    History,
    UserPlus,
    UserCog,
    Calendar,
    Trash2,
} from "lucide-react";
import { formatFechaHora } from "@/lib/formatters";
import { Usuario } from "../../types";

interface Props {
    usuario: Usuario;
}

export function AuditoriaCard({ usuario }: Props) {
    return (
        <Card className="h-full">
            <CardHeader className="pb-3">
                <CardIcon icon={History} title="Auditoría" />
            </CardHeader>

            <CardContent className="grid grid-cols-2 gap-x-6 gap-y-5">
                <Field
                    icon={UserPlus}
                    label="Creado por"
                    value={usuario.creador?.name ? `@${usuario.creador.name}` : 'Sistema'}
                />
                <Field
                    icon={Calendar}
                    label="Fecha creación"
                    value={formatFechaHora(usuario.created_at)}
                />

                <Field
                    icon={UserCog}
                    label="Actualizado por"
                    value={usuario.actualizador?.name ? `@${usuario.actualizador.name}` : '—'}
                />
                <Field
                    icon={Calendar}
                    label="Última actualización"
                    value={formatFechaHora(usuario.updated_at)}
                />

                {usuario.deleted_at && (
                    <>
                        <Field
                            icon={Trash2}
                            label="Eliminado por"
                            value={usuario.eliminador?.name ? `@${usuario.eliminador.name}` : '—'}
                        />
                        <Field
                            icon={Calendar}
                            label="Fecha eliminación"
                            value={formatFechaHora(usuario.deleted_at)}
                        />
                    </>
                )}
            </CardContent>
        </Card>
    );
}