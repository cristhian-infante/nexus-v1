import { Trash2, ZoomIn, RefreshCw } from 'lucide-react';
import { getImageUrl } from './viewer/utils';
import { getCategoriaLabel } from './viewer/constants';

interface Props {
    foto: any;
    esPendiente: boolean;
    onVer: () => void;
    onReemplazar: () => void;
    onEliminar: () => void;
}

export function EvidenceCard({ foto, esPendiente, onVer, onReemplazar, onEliminar }: Props) {
    const url = getImageUrl(foto);
    const categoriaLabel = getCategoriaLabel(foto.categoria);

    return (
        <div
            className="group relative rounded-lg overflow-hidden bg-muted/30 border hover:shadow-md transition-all cursor-pointer aspect-[16/9]"
            onClick={onVer}
        >
            {url ? (
                <img
                    src={url}
                    alt=""
                    className="w-full h-full object-cover"
                    onError={(e) => ((e.target as HTMLImageElement).src = '/placeholder-image.png')}
                />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <span className="text-3xl">🖼️</span>
                </div>
            )}

            {/* Overlay actions */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onVer();
                    }}
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white"
                >
                    <ZoomIn className="h-4 w-4" />
                </button>
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onReemplazar();
                    }}
                    className="p-2 rounded-full bg-blue-500/60 hover:bg-blue-500 text-white"
                >
                    <RefreshCw className="h-4 w-4" />
                </button>
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onEliminar();
                    }}
                    className="p-2 rounded-full bg-red-500/60 hover:bg-red-500 text-white"
                >
                    <Trash2 className="h-4 w-4" />
                </button>
            </div>

            {/* Footer info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                <div className="flex items-center justify-between">
                    <span className="text-[10px] font-medium text-white bg-black/50 px-1.5 py-0.5 rounded">
                        {categoriaLabel}
                    </span>
                    {esPendiente ? (
                        <span className="text-[10px] text-emerald-300">Pendiente</span>
                    ) : (
                        <span className="text-[10px] text-white/60">Guardada</span>
                    )}
                </div>
                <p className="text-[10px] text-white/80 truncate mt-0.5">{foto.nota || 'Sin nota'}</p>
            </div>
        </div>
    );
}