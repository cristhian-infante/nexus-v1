// viewer/EvidenceViewerHeader.tsx
import { X, ChevronLeft, ChevronRight, Download, RefreshCw, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Props {
    titulo: string;
    onClose: () => void;
    onPrev: () => void;
    onNext: () => void;
    onReemplazar: () => void;
    onEliminar: () => void;
}

export function EvidenceViewerHeader({ titulo, onClose, onPrev, onNext, onReemplazar, onEliminar }: Props) {
    return (
        <div className="flex items-center justify-between px-6 py-4 border-b bg-white">
            <div className="flex items-center gap-4">
                <h2 className="text-lg font-bold">{titulo}</h2>
                <div className="flex gap-1">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={onPrev}><ChevronLeft className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={onNext}><ChevronRight className="h-4 w-4" /></Button>
                </div>
            </div>
        </div>
    );
}