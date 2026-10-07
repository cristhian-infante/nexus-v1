// resources/js/pages/inventario/equipos/components/MobileFab.tsx

import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Plus, ScanLine, Trash2, X, PackagePlus } from 'lucide-react';
import { cn } from '@/lib/utils';
import inventario from '@/routes/inventario';

interface MobileFabProps {
    countDeleted: number;
    canViewTrash: boolean;
    canCreate: boolean;
    onScanClick: () => void;
}

interface FabAction {
    key: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    onClick: () => void;
    href?: string;
    variant?: 'default' | 'outline' | 'destructive';
}

export function MobileFab({
    countDeleted,
    canViewTrash,
    canCreate,
    onScanClick,
}: MobileFabProps) {
    const [isOpen, setIsOpen] = useState(false);

    // Cerrar al hacer scroll
    useEffect(() => {
        const handleScroll = () => {
            if (isOpen) setIsOpen(false);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isOpen]);

    // Cerrar con Escape
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) setIsOpen(false);
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [isOpen]);

    // Bloquear scroll del body cuando está abierto
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    // Acciones disponibles
    const actions: FabAction[] = [];

    if (canCreate) {
        actions.push({
            key: 'create',
            label: 'Nuevo equipo',
            icon: PackagePlus,
            href: inventario.equipos.create.url(),
            onClick: () => setIsOpen(false),
            variant: 'default',
        });
    }

    if (onScanClick) {
        actions.push({
            key: 'scan',
            label: 'Escanear código',
            icon: ScanLine,
            onClick: () => {
                onScanClick();
                setIsOpen(false);
            },
            variant: 'outline',
        });
    }

    if (canViewTrash && countDeleted > 0) {
        actions.push({
            key: 'trash',
            label: `Papelera (${countDeleted})`,
            icon: Trash2,
            href: inventario.equipos.trashed.url(),
            onClick: () => setIsOpen(false),
            variant: 'outline',
        });
    }

    if (actions.length === 0) return null;

    return (
        <>
            {/* Backdrop cuando está abierto */}
            <div
                className={cn(
                    'fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300',
                    isOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
                )}
                onClick={() => setIsOpen(false)}
                aria-hidden="true"
            />

            {/* FAB container */}
            <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

                {/* Acciones (aparecen con animación) */}
                <div
                    className={cn(
                        'flex flex-col items-end gap-2.5 transition-all duration-300',
                        isOpen
                            ? 'opacity-100 translate-y-0'
                            : 'pointer-events-none opacity-0 translate-y-2',
                    )}
                >
                    {actions.map((action, index) => {
                        const Icon = action.icon;

                        const button = (
                            <div
                                className="flex items-center gap-3 transition-all duration-300"
                                style={{
                                    transitionDelay: isOpen
                                        ? `${(actions.length - index - 1) * 50}ms`
                                        : '0ms',
                                }}
                            >
                                {/* Label */}
                                <span className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-lg">
                                    {action.label}
                                </span>

                                {/* Botón */}
                                <Button
                                    type="button"
                                    size="icon"
                                    variant={action.variant === 'default' ? 'default' : 'outline'}
                                    className={cn(
                                        'size-12 shrink-0 rounded-full shadow-lg transition-transform active:scale-95',
                                        action.variant === 'default' &&
                                            'bg-primary text-primary-foreground',
                                    )}
                                    onClick={action.onClick}
                                >
                                    <Icon className="size-5" />
                                </Button>
                            </div>
                        );

                        if (action.href) {
                            return (
                                <Link key={action.key} href={action.href}>
                                    {button}
                                </Link>
                            );
                        }

                        return <div key={action.key}>{button}</div>;
                    })}
                </div>

                {/* Botón principal */}
                <Button
                    type="button"
                    size="icon"
                    className={cn(
                        'relative size-14 rounded-full bg-primary text-primary-foreground shadow-xl transition-all duration-300 active:scale-95',
                        isOpen && 'rotate-45',
                    )}
                    onClick={() => setIsOpen((v) => !v)}
                    aria-label={isOpen ? 'Cerrar acciones' : 'Abrir acciones'}
                    aria-expanded={isOpen}
                >
                    <Plus
                        className={cn(
                            'absolute size-6 transition-all duration-300',
                            isOpen ? 'rotate-0 opacity-0' : 'rotate-0 opacity-100',
                        )}
                    />
                    <X
                        className={cn(
                            'absolute size-6 transition-all duration-300',
                            isOpen ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0',
                        )}
                    />
                </Button>
            </div>
        </>
    );
}