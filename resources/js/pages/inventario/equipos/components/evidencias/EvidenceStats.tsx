import { Info, FileImage, HardDrive, ShieldCheck } from 'lucide-react';

interface Props {
    totalCategoriasUsadas: number;
    maxPorCategoria: number;
    totalFotos: number;
}

export function EvidenceStats({ totalCategoriasUsadas, maxPorCategoria, totalFotos }: Props) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-muted-foreground border-t pt-4 mt-4">
            <div className="flex items-center gap-2">
                <FileImage className="h-4 w-4" />
                <span><strong className="text-foreground">{totalCategoriasUsadas}</strong> categorías usadas</span>
            </div>
            <div className="flex items-center gap-2">
                <Info className="h-4 w-4" />
                <span>Máx. <strong className="text-foreground">{maxPorCategoria}</strong> fotos por categoría</span>
            </div>
            <div className="flex items-center gap-2">
                <HardDrive className="h-4 w-4" />
                <span>Máx. 8 MB por archivo</span>
            </div>
            <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" />
                <span>Tus fotos están seguras</span>
            </div>
        </div>
    );
}