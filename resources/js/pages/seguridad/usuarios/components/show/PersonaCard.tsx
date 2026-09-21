// resources/js/pages/seguridad/usuarios/components/show/PersonaCard.tsx

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CardIcon } from "@/components/ui/card-icon";
import { Field } from "@/components/ui/field";
import {
    User,
    CreditCard,
    Building2,
    MapPin,
    Briefcase,
    MapPinned,
    Flag,
} from "lucide-react";
import { Persona } from "../../types";

interface Props {
    persona: Persona;
}

export function PersonaCard({ persona }: Props) {
    const nombreCompleto = `${persona.apellidos ?? ''} ${persona.nombres}`.trim();

    return (
        <Card>
            <CardHeader className="pb-3">
                <CardIcon
                    icon={User}
                    title="Datos de la persona"
                    description="Información vinculada al usuario"
                />
            </CardHeader>

            <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-5">
                <Field
                    icon={User}
                    label="Nombre completo"
                    value={nombreCompleto}
                    className="col-span-full md:col-span-2"
                />

                <Field
                    icon={CreditCard}
                    label="Documento"
                    value={
                        persona.numero_documento
                            ? `${persona.tipo_documento ?? ''} ${persona.numero_documento}`.trim()
                            : '—'
                    }
                    mono
                />

                <Field
                    icon={Building2}
                    label="Empresa"
                    value={persona.empresa?.razon_social ?? '—'}
                />

                <Field
                    icon={MapPin}
                    label="Sede"
                    value={persona.sede?.nombre ?? '—'}
                />

                <Field
                    icon={Briefcase}
                    label="Cargo"
                    value={persona.cargo?.nombre ?? '—'}
                />

                <Field
                    icon={MapPinned}
                    label="Departamento"
                    value={persona.departamento ?? '—'}
                />

                <Field
                    icon={MapPinned}
                    label="Ciudad"
                    value={persona.ciudad ?? '—'}
                />

                <Field
                    icon={Flag}
                    label="País"
                    value={persona.pais ?? '—'}
                />
            </CardContent>
        </Card>
    );
}