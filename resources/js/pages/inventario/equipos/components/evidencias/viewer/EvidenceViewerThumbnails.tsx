// viewer/EvidenceViewerThumbnails.tsx
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

interface Props {
    fotos: any[];
    currentIndex: number;
    onSelect: (index: number) => void;
}

export function EvidenceViewerThumbnails({ fotos, currentIndex, onSelect }: Props) {
    return (
        <div className="flex items-center gap-2">
            {/* Botón anterior */}
            <button
                onClick={() => currentIndex > 0 && onSelect(currentIndex - 1)}
                className="flex-shrink-0 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
                disabled={currentIndex === 0}
            >
                <ChevronLeft className="h-4 w-4" />
            </button>

            {/* Miniaturas visibles */}
            <div className="flex gap-2 overflow-x-auto max-w-[calc(100%-60px)] py-1">
                {fotos.map((foto, idx) => (
                    <button
                        key={idx}
                        onClick={() => onSelect(idx)}
                        className={`relative w-20 h-14 rounded-md overflow-hidden border-2 transition-all ${idx === currentIndex ? 'border-blue-500' : 'border-transparent opacity-60 hover:opacity-100'
                            }`}
                    >
                        <img src={foto.url} alt="" className="w-full h-full object-cover" />
                        <span className="absolute bottom-0 left-0 bg-blue-600 text-white text-[10px] px-1.5 rounded-tr">{idx + 1}</span>
                    </button>
                ))}
            </div>

            {/* Botón siguiente */}
            <button
                onClick={() => currentIndex < fotos.length - 1 && onSelect(currentIndex + 1)}
                className="flex-shrink-0 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
                disabled={currentIndex === fotos.length - 1}
            >
                <ChevronRight className="h-4 w-4" />
            </button>

            {/* Botón agregar más */}
            <button className="flex-shrink-0 w-20 h-14 rounded-md border-2 border-dashed border-white/30 flex items-center justify-center text-white/60 hover:bg-white/10">
                <Plus className="h-5 w-5" />
            </button>
        </div>
    );
}