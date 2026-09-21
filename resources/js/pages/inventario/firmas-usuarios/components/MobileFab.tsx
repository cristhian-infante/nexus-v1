import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, X, PenTool } from 'lucide-react';
import { cn } from '@/lib/utils';
import inventario from '@/routes/inventario';

interface MobileFabProps {
    countDeleted: number;
    canViewTrash: boolean;
    canCreate: boolean;
    onCreateClick: () => void;
}

export function MobileFab({ countDeleted, canViewTrash, canCreate, onCreateClick }: MobileFabProps) {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => isOpen && setIsOpen(false);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isOpen]);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) setIsOpen(false);
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [isOpen]);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    if (!canCreate && !canViewTrash) return null;

    return (
        <>
            <div
                className={cn(
                    'fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300',
                    isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
                )}
                onClick={() => setIsOpen(false)}
                aria-hidden="true"
            />

            <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
                <div
                    className={cn(
                        'flex flex-col items-end gap-2.5 transition-all duration-300',
                        isOpen
                            ? 'opacity-100 translate-y-0'
                            : 'pointer-events-none opacity-0 translate-y-2'
                    )}
                >
                    {canCreate && (
                        <div className="flex items-center gap-3">
                            <span className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold shadow-lg">
                                Nueva firma
                            </span>
                            <Button
                                size="icon"
                                className="size-12 rounded-full shadow-lg active:scale-95 bg-primary text-primary-foreground"
                                onClick={() => {
                                    onCreateClick();
                                    setIsOpen(false);
                                }}
                            >
                                <PenTool className="size-5" />
                            </Button>
                        </div>
                    )}

                    {canViewTrash && countDeleted > 0 && (
                        <Link href={inventario.firmasUsuarios.trashed()}>
                            <div className="flex items-center gap-3">
                                <span className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold shadow-lg">
                                    Papelera ({countDeleted})
                                </span>
                                <Button size="icon" variant="outline" className="size-12 rounded-full shadow-lg">
                                    <Trash2 className="size-5" />
                                </Button>
                            </div>
                        </Link>
                    )}
                </div>

                <Button
                    size="icon"
                    className={cn(
                        'relative size-14 rounded-full bg-primary text-primary-foreground shadow-xl active:scale-95 transition-all duration-300',
                        isOpen && 'rotate-45'
                    )}
                    onClick={() => setIsOpen((v) => !v)}
                >
                    <Plus className={cn('absolute size-6 transition-all', isOpen ? 'opacity-0' : 'opacity-100')} />
                    <X className={cn('absolute size-6 transition-all', isOpen ? 'opacity-100' : '-rotate-90 opacity-0')} />
                </Button>
            </div>
        </>
    );
}