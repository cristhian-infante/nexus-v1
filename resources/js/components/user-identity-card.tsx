// resources/js/components/user-identity-card.tsx

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Briefcase, Building2, MapPin } from 'lucide-react';
import type { Auth } from '@/types';
import { cn } from '@/lib/utils';

interface Props {
    user: Auth['user'];
}

export function UserIdentityCard({ user }: Props) {
    const initials = user.name
        .split(' ')
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

    const persona = user.persona;

    return (
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            {/* Avatar */}
            <Avatar className="size-20 shrink-0 ring-2 ring-primary/20">
                <AvatarFallback className="bg-primary text-primary-foreground text-xl font-semibold">
                    {initials}
                </AvatarFallback>
            </Avatar>

            {/* Info */}
            <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-semibold">
                        {persona
                            ? `${persona.nombres} ${persona.apellidos ?? ''}`.trim()
                            : user.name}
                    </h2>

                    {/* Estado activo */}
                    {user.estado && (
                        <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                            <span className="size-1.5 rounded-full bg-emerald-500" />
                            Cuenta activa
                        </span>
                    )}
                </div>

                <p className="text-sm text-muted-foreground">
                    {user.email}
                </p>

                {/* Metadata: cargo, empresa, sede */}
                {persona && (
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-xs text-muted-foreground">
                        {persona.cargo && (
                            <span className="inline-flex items-center gap-1.5">
                                <Briefcase className="size-3.5" />
                                {persona.cargo}
                            </span>
                        )}
                        {persona.empresa && (
                            <span className="inline-flex items-center gap-1.5">
                                <Building2 className="size-3.5" />
                                {persona.empresa}
                            </span>
                        )}
                        {persona.sede && (
                            <span className="inline-flex items-center gap-1.5">
                                <MapPin className="size-3.5" />
                                {persona.sede}
                            </span>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}