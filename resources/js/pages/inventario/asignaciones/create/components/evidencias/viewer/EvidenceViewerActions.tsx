// viewer/EvidenceViewerActions.tsx
import { RefreshCw, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Props {
    onReemplazar: () => void;
    onEliminar: () => void;
}

export function EvidenceViewerActions({ onReemplazar, onEliminar }: Props) {
    return (
        <div className="p-6 border-t bg-muted/10 space-y-3">
            <h3 className="text-sm font-bold">Acciones</h3>
            <Button variant="outline" className="w-full justify-center gap-2 text-blue-600 border-blue-200" onClick={onReemplazar}>
                <RefreshCw className="h-4 w-4" /> Reemplazar imagen
            </Button>
            <Button variant="outline" className="w-full justify-center gap-2 text-red-600 border-red-200" onClick={onEliminar}>
                <Trash2 className="h-4 w-4" /> Eliminar imagen
            </Button>
        </div>
    );
}