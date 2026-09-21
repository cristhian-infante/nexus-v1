// resources/js/pages/seguridad/usuarios/components/show/DatosAccesoCard.tsx

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CardIcon } from "@/components/ui/card-icon";
import { Field } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";
import {
    Shield,
    Mail,
    KeyRound,
    CheckCircle2,
    XCircle,
    Lock,
} from "lucide-react";
import { Usuario } from "../../types";

interface Props {
    usuario: Usuario;
}

export function DatosAccesoCard({ usuario }: Props) {
    return (
        <Card className="h-full">
            <CardHeader className="pb-3">
                <CardIcon icon={Lock} title="Datos de acceso" />
            </CardHeader>

            <CardContent className="grid grid-cols-2 gap-x-6 gap-y-5">
                <Field
                    icon={Mail}
                    label="Correo"
                    value={usuario.email}
                    className="col-span-full"
                />

                <Field
                    icon={CheckCircle2}
                    label="Email verificado"
                    value={
                        usuario.email_verified_at
                            ? new Date(usuario.email_verified_at).toLocaleDateString('es-PE')
                            : 'No verificado'
                    }
                />

                <Field
                    icon={KeyRound}
                    label="Cambio de contraseña"
                    value={
                        usuario.password_changed_at
                            ? new Date(usuario.password_changed_at).toLocaleDateString('es-PE')
                            : '—'
                    }
                />

                <Field
                    icon={Shield}
                    label="Debe cambiar contraseña"
                    value={
                        <Badge
                            variant="outline"
                            className={
                                usuario.must_change_password
                                    ? 'border-amber-200 bg-amber-50 text-amber-700'
                                    : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            }
                        >
                            {usuario.must_change_password ? 'Sí' : 'No'}
                        </Badge>
                    }
                />

                <Field
                    icon={usuario.estado ? CheckCircle2 : XCircle}
                    label="Estado"
                    value={
                        <Badge variant={usuario.estado ? 'default' : 'destructive'}>
                            {usuario.estado ? 'Activo' : 'Inactivo'}
                        </Badge>
                    }
                />
            </CardContent>
        </Card>
    );
}