// resources/js/pages/seguridad/usuarios/components/show/UsuarioHeader.tsx

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
    Mail,
    CheckCircle2,
    XCircle,
    Shield,
    User as UserIcon,
    Calendar,
    KeyRound,
} from "lucide-react";
import { Usuario } from "../../types";
import { cn } from "@/lib/utils";

interface Props {
    usuario: Usuario;
}

export function UsuarioHeader({ usuario }: Props) {
    const initials = usuario.name
        .split(' ')
        .map(w => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

    const personaNombre = usuario.persona
        ? `${usuario.persona.nombres} ${usuario.persona.apellidos ?? ''}`.trim()
        : null;

    return (
        <Card className="overflow-hidden">
            <div className={cn("h-1 w-full", usuario.estado ? "bg-emerald-500" : "bg-rose-500")} />

            <CardContent className="p-5">
                <div className="flex flex-wrap items-start gap-5">
                    {/* Avatar */}
                    <Avatar className="size-16 shrink-0">
                        <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">
                            {initials || <UserIcon className="size-6" />}
                        </AvatarFallback>
                    </Avatar>

                    {/* Info */}
                    <div className="min-w-0 flex-1 space-y-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <h1 className="text-2xl font-bold tracking-tight">
                                {usuario.name}
                            </h1>

                            <Badge
                                variant="outline"
                                className={cn(
                                    "gap-1.5 border font-medium",
                                    usuario.estado
                                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                        : "bg-rose-50 text-rose-700 border-rose-200"
                                )}
                            >
                                {usuario.estado ? (
                                    <CheckCircle2 className="size-3" />
                                ) : (
                                    <XCircle className="size-3" />
                                )}
                                {usuario.estado ? "Activo" : "Inactivo"}
                            </Badge>

                            {usuario.must_change_password && (
                                <Badge variant="outline" className="gap-1 border-amber-200 bg-amber-50 text-amber-700">
                                    <KeyRound className="size-3" />
                                    Debe cambiar contraseña
                                </Badge>
                            )}
                        </div>

                        {/* Metadata */}
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                                <Mail className="size-3.5" />
                                <span className="font-medium text-foreground">{usuario.email}</span>
                            </span>

                            {usuario.email_verified_at && (
                                <>
                                    <Separator orientation="vertical" className="h-3.5" />
                                    <span className="inline-flex items-center gap-1.5 text-emerald-600">
                                        <CheckCircle2 className="size-3.5" />
                                        Correo verificado
                                    </span>
                                </>
                            )}

                            {personaNombre && (
                                <>
                                    <Separator orientation="vertical" className="h-3.5" />
                                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                                        <UserIcon className="size-3.5" />
                                        {personaNombre}
                                    </span>
                                </>
                            )}
                        </div>

                        {/* Roles resumidos */}
                        {usuario.roles && usuario.roles.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                                <Shield className="size-3.5 text-muted-foreground" />
                                {usuario.roles.slice(0, 3).map((role) => (
                                    <Badge key={role.id} variant="secondary" className="text-[11px]">
                                        {role.label ?? role.name}
                                    </Badge>
                                ))}
                                {usuario.roles.length > 3 && (
                                    <Badge variant="secondary" className="text-[11px]">
                                        +{usuario.roles.length - 3} más
                                    </Badge>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Fecha creación */}
                    <div className="flex shrink-0 flex-col items-end gap-1 rounded-lg bg-muted/40 px-4 py-2.5">
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                            Creado
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                            <Calendar className="size-3.5" />
                            {new Date(usuario.created_at).toLocaleDateString('es-PE', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                            })}
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}