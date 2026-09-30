// resources/js/pages/soporte/tickets/components/VisorImagenes.tsx
import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import type { Adjunto } from '../types';
import { tamanoLegible } from './badges';

type Props = {
    imagenes: Adjunto[];
    /** Imagen abierta; null = visor cerrado */
    indice: number | null;
    onCambiar: (indice: number | null) => void;
    url: (adjunto: Adjunto, descargar?: boolean) => string;
};

/** Visor a pantalla completa dentro de la página: flechas (o teclado) para pasar, Esc para cerrar. */
export function VisorImagenes({ imagenes, indice, onCambiar, url }: Props) {
    const abierta = indice !== null ? imagenes[indice] : undefined;
    const hayVarias = imagenes.length > 1;

    const mover = (paso: number) => {
        if (indice === null) return;
        onCambiar((indice + paso + imagenes.length) % imagenes.length);
    };

    useEffect(() => {
        if (indice === null || !hayVarias) return;
        const alTeclear = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') mover(1);
            if (e.key === 'ArrowLeft') mover(-1);
        };
        window.addEventListener('keydown', alTeclear);
        return () => window.removeEventListener('keydown', alTeclear);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [indice, hayVarias]);

    const botonRedondo =
        'flex size-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-black/70';

    return (
        <Dialog
            open={!!abierta}
            onOpenChange={(abrir) => !abrir && onCambiar(null)}
        >
            <DialogContent
                showCloseButton={false}
                className="flex h-[92vh] w-[96vw] max-w-[96vw] flex-col gap-0 border-0 bg-black/90 p-0 shadow-2xl sm:max-w-[96vw] sm:rounded-2xl"
            >
                {abierta && (
                    <>
                        {/* Barra superior */}
                        <div className="flex items-center justify-between gap-3 px-4 py-3 text-white">
                            <div className="min-w-0">
                                <DialogTitle className="truncate text-sm font-medium text-white">
                                    {abierta.nombre}
                                </DialogTitle>
                                <DialogDescription className="text-xs text-white/60">
                                    {tamanoLegible(abierta.tamano)}
                                    {hayVarias &&
                                        ` · ${indice! + 1} de ${imagenes.length}`}
                                </DialogDescription>
                            </div>
                            <div className="flex shrink-0 items-center gap-2">
                                <a
                                    href={url(abierta, true)}
                                    className={botonRedondo}
                                    title="Descargar"
                                    aria-label="Descargar imagen"
                                >
                                    <Download className="size-4" />
                                </a>
                                <button
                                    type="button"
                                    onClick={() => onCambiar(null)}
                                    className={botonRedondo}
                                    title="Cerrar (Esc)"
                                    aria-label="Cerrar"
                                >
                                    <X className="size-5" />
                                </button>
                            </div>
                        </div>

                        {/* Imagen */}
                        <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-16">
                            <img
                                key={abierta.id}
                                src={url(abierta)}
                                alt={abierta.nombre}
                                className="max-h-full max-w-full rounded-lg object-contain select-none"
                            />

                            {hayVarias && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => mover(-1)}
                                        className={cn(
                                            botonRedondo,
                                            'absolute top-1/2 left-3 -translate-y-1/2',
                                        )}
                                        aria-label="Imagen anterior"
                                    >
                                        <ChevronLeft className="size-5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => mover(1)}
                                        className={cn(
                                            botonRedondo,
                                            'absolute top-1/2 right-3 -translate-y-1/2',
                                        )}
                                        aria-label="Imagen siguiente"
                                    >
                                        <ChevronRight className="size-5" />
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Miniaturas */}
                        {hayVarias && (
                            <div className="flex justify-center gap-2 overflow-x-auto px-4 pb-4">
                                {imagenes.map((img, i) => (
                                    <button
                                        key={img.id}
                                        type="button"
                                        onClick={() => onCambiar(i)}
                                        className={cn(
                                            'size-14 shrink-0 overflow-hidden rounded-md border-2 transition',
                                            i === indice
                                                ? 'border-white'
                                                : 'border-transparent opacity-60 hover:opacity-100',
                                        )}
                                        aria-label={`Ver ${img.nombre}`}
                                    >
                                        <img
                                            src={url(img)}
                                            alt=""
                                            className="size-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
