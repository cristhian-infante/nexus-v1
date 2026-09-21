import { UploadCloud } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Props {
    onSeleccionar: () => void;
}

export function EvidenceEmptyState({ onSeleccionar }: Props) {
    return (
        <div className="flex flex-col items-center justify-center py-10 border-2 border-dashed rounded-xl bg-muted/20 my-4">
            <UploadCloud className="h-12 w-12 text-muted-foreground mb-3" />
            <h4 className="text-sm font-medium mb-1">No hay evidencias aún</h4>
            <p className="text-xs text-muted-foreground mb-4">Arrastra y suelta fotos aquí o haz clic en el botón para seleccionar</p>
            <Button size="sm" onClick={onSeleccionar} className="gap-2">
                <UploadCloud className="h-4 w-4" /> Seleccionar fotos
            </Button>
        </div>
    );
}