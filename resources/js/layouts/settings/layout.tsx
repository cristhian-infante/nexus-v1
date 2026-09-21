// resources/js/layouts/settings-layout.tsx

import { Link } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { cn, toUrl } from '@/lib/utils';
import { edit as editAppearance } from '@/routes/appearance';
import { edit } from '@/routes/profile';
import { edit as editSecurity } from '@/routes/security';
import type { NavItem } from '@/types';

const tabs: NavItem[] = [
    { title: 'Perfil', href: edit(), permission: '' },
    { title: 'Seguridad', href: editSecurity(), permission: '' },
    { title: 'Apariencia', href: editAppearance(), permission: '' },
];

export default function SettingsLayout({ children }: PropsWithChildren) {
    const { isCurrentOrParentUrl } = useCurrentUrl();

    return (
        <div className="w-full px-6 py-8 md:px-10">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">
                    Configuración
                </h1>
                <p className="mt-1.5 text-sm text-muted-foreground">
                    Administra tu perfil, tu contraseña y la apariencia de la aplicación.
                </p>
            </div>

            {/* Tabs con underline */}
            <div className="mb-8 border-b">
                <nav className="-mb-px flex gap-6" aria-label="Configuración">
                    {tabs.map((item, index) => {
                        const activo = isCurrentOrParentUrl(item.href);
                        return (
                            <Link
                                key={`${toUrl(item.href)}-${index}`}
                                href={item.href}
                                className={cn(
                                    'border-b-2 pb-3 text-sm font-medium transition-colors',
                                    activo
                                        ? 'border-foreground text-foreground'
                                        : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border',
                                )}
                            >
                                {item.title}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Contenido */}
            <div className="max-w-6xl space-y-8">
                {children}
            </div>
        </div>
    );
}