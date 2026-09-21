import { Button } from '@/components/ui/button';
import { Plus, ListFilter, LayoutGrid } from 'lucide-react';

interface Props {
    onAgregar: () => void;
    onOrdenar: () => void;
    vista: 'grid' | 'list';
    onCambiarVista: (v: 'grid' | 'list') => void;
    deshabilitado?: boolean;
}

export function EvidenceToolbar({ onAgregar, onOrdenar, vista, onCambiarVista, deshabilitado }: Props) {
    return (
        <div className="flex items-center justify-between py-3 border-b">
            <div className="flex items-center gap-2">
                <Button variant="default" size="sm" onClick={onAgregar} disabled={deshabilitado} className="gap-2">
                    <Plus className="h-4 w-4" /> Agregar fotos
                </Button>
                <Button variant="outline" size="sm" onClick={onOrdenar} className="gap-2">
                    <ListFilter className="h-4 w-4" /> Ordenar
                </Button>
            </div>
            <div className="flex items-center gap-1">
                <Button variant={vista === 'grid' ? 'secondary' : 'ghost'} size="icon" className="h-8 w-8" onClick={() => onCambiarVista('grid')}>
                    <LayoutGrid className="h-4 w-4" />
                </Button>
                <Button variant={vista === 'list' ? 'secondary' : 'ghost'} size="icon" className="h-8 w-8" onClick={() => onCambiarVista('list')}>
                    <ListFilter className="h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}