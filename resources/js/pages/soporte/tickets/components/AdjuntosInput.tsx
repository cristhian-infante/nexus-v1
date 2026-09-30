// resources/js/pages/soporte/tickets/components/AdjuntosInput.tsx
import { useRef, useState } from 'react';
import { FileText, ImageIcon, Paperclip, UploadCloud, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { LimitesAdjuntos } from '../types';
import { tamanoLegible } from './badges';

type Props = {
    limites: LimitesAdjuntos;
    /** Mensajes de error de "adjuntos" y "adjuntos.N" */
    errores?: Record<string, string | undefined>;
    /** Compacto: solo un botón (para responder); si no, zona para soltar archivos. */
    compacto?: boolean;
};

/**
 * Selector de archivos que vive dentro de un <Form> de Inertia: el input nativo "adjuntos[]" es el
 * que se envía, y la lista permite quitar archivos sincronizando input.files con DataTransfer.
 */
export function AdjuntosInput({
    limites,
    errores = {},
    compacto = false,
}: Props) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [archivos, setArchivos] = useState<File[]>([]);
    const [aviso, setAviso] = useState<string | null>(null);
    const [arrastrando, setArrastrando] = useState(false);

    const sincronizar = (lista: File[]) => {
        const dt = new DataTransfer();
        lista.forEach((f) => dt.items.add(f));
        if (inputRef.current) inputRef.current.files = dt.files;
        setArchivos(lista);
    };

    // Al elegir, el navegador reemplaza input.files: se suma a lo ya elegido y se vuelve a sincronizar
    const agregar = (nuevos: File[]) => {
        const maxBytes = limites.maxKb * 1024;
        const extensiones = limites.extensiones.map((e) => e.toLowerCase());
        const validos = nuevos.filter(
            (f) =>
                f.size <= maxBytes &&
                extensiones.includes(
                    f.name.split('.').pop()?.toLowerCase() ?? '',
                ),
        );
        const lista = [...archivos, ...validos].slice(0, limites.maxArchivos);

        setAviso(
            validos.length < nuevos.length
                ? `Algunos archivos no se agregaron: superan ${limites.maxKb / 1024} MB o no son de un tipo permitido.`
                : archivos.length + validos.length > limites.maxArchivos
                  ? `Máximo ${limites.maxArchivos} archivos.`
                  : null,
        );
        sincronizar(lista);
    };

    const quitar = (indice: number) =>
        sincronizar(archivos.filter((_, i) => i !== indice));
    const lleno = archivos.length >= limites.maxArchivos;

    const mensajes = [
        aviso,
        ...Object.entries(errores)
            .filter(([k]) => k === 'adjuntos' || k.startsWith('adjuntos.'))
            .map(([, v]) => v),
    ].filter(Boolean);

    return (
        <div className="space-y-2">
            <input
                ref={inputRef}
                type="file"
                name="adjuntos[]"
                multiple
                hidden
                accept={limites.extensiones.map((e) => `.${e}`).join(',')}
                onChange={(e) =>
                    agregar(e.target.files ? Array.from(e.target.files) : [])
                }
            />

            {compacto ? (
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => inputRef.current?.click()}
                    disabled={lleno}
                    className="text-muted-foreground"
                >
                    <Paperclip className="mr-1.5 h-4 w-4" />
                    Adjuntar
                </Button>
            ) : (
                <button
                    type="button"
                    disabled={lleno}
                    onClick={() => inputRef.current?.click()}
                    onDragOver={(e) => {
                        e.preventDefault();
                        setArrastrando(true);
                    }}
                    onDragLeave={() => setArrastrando(false)}
                    onDrop={(e) => {
                        e.preventDefault();
                        setArrastrando(false);
                        agregar(Array.from(e.dataTransfer.files));
                    }}
                    className={cn(
                        'flex w-full flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed px-4 py-6 text-center transition',
                        arrastrando
                            ? 'border-primary bg-primary/5'
                            : 'border-muted-foreground/20 hover:border-primary/50 hover:bg-muted/30',
                        lleno && 'pointer-events-none opacity-50',
                    )}
                >
                    <UploadCloud className="size-6 text-muted-foreground" />
                    <span className="text-sm">
                        <span className="font-medium text-primary">
                            Elige archivos
                        </span>{' '}
                        o arrástralos aquí
                    </span>
                    <span className="text-xs text-muted-foreground">
                        Capturas, PDF, Word o Excel · hasta{' '}
                        {limites.maxArchivos} archivos de {limites.maxKb / 1024}{' '}
                        MB
                    </span>
                </button>
            )}

            {archivos.length > 0 && (
                <ul className={cn('grid gap-2', !compacto && 'sm:grid-cols-2')}>
                    {archivos.map((f, i) => {
                        const Icono = f.type.startsWith('image/')
                            ? ImageIcon
                            : FileText;
                        return (
                            <li
                                key={`${f.name}-${i}`}
                                className="flex items-center gap-2 rounded-lg border bg-background px-2.5 py-1.5 text-sm"
                            >
                                <Icono className="size-4 shrink-0 text-muted-foreground" />
                                <span className="min-w-0 flex-1 truncate">
                                    {f.name}
                                </span>
                                <span className="shrink-0 text-xs text-muted-foreground">
                                    {tamanoLegible(f.size)}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => quitar(i)}
                                    className="rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                                    aria-label={`Quitar ${f.name}`}
                                >
                                    <X className="size-3.5" />
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}

            {mensajes.map((m) => (
                <p key={m} className="text-sm text-red-600 dark:text-red-400">
                    {m}
                </p>
            ))}
        </div>
    );
}
