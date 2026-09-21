// resources/js/pages/seguridad/roles/components/MobileFab.tsx

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus, ShieldPlus, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Props {
    canCreate: boolean;
    onCreateClick: () => void;
}

export function MobileFab({ canCreate, onCreateClick }: Props) {
    const [isOpen, setIsOpen] = useState(false);

    // Cerrar al scroll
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

    // Bloquear scroll del body
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    if (!canCreate) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className={cn(
                    'fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300',
                    isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
                )}
                onClick={() => setIsOpen(false)}
                aria-hidden="true"
            />

            {/* FAB */}
            <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
                {/* Acción (Nuevo rol) */}
                <div
                    className={cn(
                        'flex items-center gap-3 transition-all duration-300',
                        isOpen
                            ? 'translate-y-0 opacity-100'
                            : 'pointer-events-none translate-y-2 opacity-0'
                    )}
                >
                    <span className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-lg">
                        Nuevo rol
                    </span>

                    <Button
                        type="button"
                        size="icon"
                        className="size-12 shrink-0 rounded-full bg-primary text-primary-foreground shadow-lg transition-transform active:scale-95"
                        onClick={() => {
                            onCreateClick();
                            setIsOpen(false);
                        }}
                    >
                        <ShieldPlus className="size-5" />
                    </Button>
                </div>

                {/* Botón principal */}
                <Button
                    type="button"
                    size="icon"
                    className={cn(
                        'relative size-14 rounded-full bg-primary text-primary-foreground shadow-xl transition-all duration-300 active:scale-95',
                        isOpen && 'rotate-45'
                    )}
                    onClick={() => setIsOpen((v) => !v)}
                    aria-label={isOpen ? 'Cerrar acciones' : 'Abrir acciones'}
                    aria-expanded={isOpen}
                >
                    <Plus
                        className={cn(
                            'absolute size-6 transition-all duration-300',
                            isOpen ? 'opacity-0' : 'opacity-100'
                        )}
                    />
                    <X
                        className={cn(
                            'absolute size-6 transition-all duration-300',
                            isOpen ? 'opacity-100' : '-rotate-90 opacity-0'
                        )}
                    />
                </Button>
            </div>
        </>
    );
}