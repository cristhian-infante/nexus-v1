// resources/js/pages/seguridad/usuarios/components/show/RolesCard.tsx

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CardIcon } from "@/components/ui/card-icon";
import { Badge } from "@/components/ui/badge";
import { Shield, ShieldCheck, ShieldX } from "lucide-react";
import { Role } from "../../types";

interface Props {
    roles: Role[];
}

export function RolesCard({ roles }: Props) {
    return (
        <Card>
            <CardHeader className="pb-3">
                <CardIcon
                    icon={Shield}
                    title="Roles asignados"
                    description={`${roles.length} ${roles.length === 1 ? 'rol' : 'roles'} en el sistema`}
                />
            </CardHeader>

            <CardContent>
                {roles.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-2 rounded-md border border-dashed py-8 text-center">
                        <ShieldX className="size-8 text-muted-foreground/40" />
                        <div>
                            <p className="text-sm font-medium">Sin roles asignados</p>
                            <p className="text-xs text-muted-foreground">
                                Este usuario no tiene roles configurados.
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-wrap gap-2">
                        {roles.map((role) => (
                            <Badge
                                key={role.id}
                                variant="outline"
                                className="gap-1.5 border-blue-200 bg-blue-50 px-3 py-1.5 text-blue-700"
                            >
                                <ShieldCheck className="size-3.5" />
                                {role.label ?? role.name}
                            </Badge>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}