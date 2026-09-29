// resources/js/pages/soporte/tickets/components/ListaAdjuntos.tsx
import { useState } from 'react';
import { Download, FileText, ZoomIn } from 'lucide-react';
import tickets from '@/routes/soporte/tickets';
import { cn } from '@/lib/utils';
import type { Adjunto } from '../types';
import { tamanoLegible } from './badges';
import { VisorImagenes } from './VisorImagenes';

/**
 * Miniaturas de imágenes (se amplían en el visor, sin salir de la página) y fichas de archivos
 * (se descargan). El servidor valida el acceso a cada adjunto.
 */
export function ListaAdjuntos({
    ticketId,
    adjuntos,
    alinear = 'inicio',
    alCargarImagen,
}: {
    ticketId: number;
    adjuntos: Adjunto[];
    alinear?: 'inicio' | 'fin';
    /** Para que el chat siga pegado abajo cuando una imagen termina de cargar */
    alCargarImagen?: () => void;
}) {
    const [abierta, setAbierta] = useState<number | null>(null);

    if (adjuntos.length === 0) return null;

    const url = (a: Adjunto, descargar = false) =>
        tickets.adjuntos.show(
            { ticket: ticketId, adjunto: a.id },
            descargar ? { query: { descargar: 1 } } : undefined,
        ).url;
    const imagenes = adjuntos.filter((a) => a.es_imagen);
    const archivos = adjuntos.filter((a) => !a.es_imagen);
    const fila = cn('flex flex-wrap gap-2', alinear === 'fin' && 'justify-end');

    return (
        <div className="space-y-2">
            {imagenes.length > 0 && (
                <div className={fila}>
                    {imagenes.map((a, i) => (
                        <button
                            key={a.id}
                            type="button"
                            onClick={() => setAbierta(i)}
                            title={a.nombre}
                            className="group relative block overflow-hidden rounded-xl border bg-muted transition hover:ring-2 hover:ring-primary/30"
                        >
                            <img
                                src={url(a)}
                                alt={a.nombre}
                                className="h-32 w-44 object-cover"
                                loading="lazy"
                                onLoad={alCargarImagen}
                            />
                            <span className="absolute inset-0 flex items-center justify-center bg-black/0 text-white opacity-0 transition group-hover:bg-black/30 group-hover:opacity-100">
                                <ZoomIn className="size-6" />
                            </span>
                        </button>
                    ))}
                </div>
            )}
            {archivos.length > 0 && (
                <div className={fila}>
                    {archivos.map((a) => (
                        <a
                            key={a.id}
                            href={url(a, true)}
                            title={`Descargar ${a.nombre}`}
                            className="group flex max-w-[16rem] items-center gap-2.5 rounded-xl border bg-background px-3 py-2 text-sm transition hover:border-primary/40 hover:bg-muted/40"
                        >
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <FileText className="size-4" />
                            </span>
                            <span className="min-w-0 flex-1">
                                <span className="block truncate font-medium">
                                    {a.nombre}
                                </span>
                                <span className="block text-xs text-muted-foreground">
                                    {tamanoLegible(a.tamano)}
                                </span>
                            </span>
                            <Download className="size-4 shrink-0 text-muted-foreground transition group-hover:text-primary" />
                        </a>
                    ))}
                </div>
            )}

            <VisorImagenes
                imagenes={imagenes}
                indice={abierta}
                onCambiar={setAbierta}
                url={url}
            />
        </div>
    );
}
