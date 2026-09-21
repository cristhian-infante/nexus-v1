import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Tag, CalendarDays, CheckCircle2, Pencil, FileText } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { getCategoriaLabel } from './constants';

interface FotoParaVer {
    id?: string;
    idExistente?: number;
    url: string;
    nombre?: string;
    nota: string;
    esPendiente: boolean;
    categoria?: string;
    evento?: string;
    fecha?: string;
    estado?: string;
}

interface Props {
    foto: FotoParaVer;
    onNotaChange?: (nota: string) => void;
}

export function EvidenceViewerInfo({ foto, onNotaChange }: Props) {
    const [notaLocal, setNotaLocal] = useState(foto.nota || '');

    useEffect(() => {
        setNotaLocal(foto.nota || '');
    }, [foto.id, foto.idExistente, foto.url]);

    const handleChange = (valor: string) => {
        setNotaLocal(valor);
        onNotaChange?.(valor);
    };

    return (
        <div className="p-6 space-y-6">
            <div>
                <h3 className="text-sm font-bold mb-3">Información</h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Tag className="h-4 w-4" /> Categoría
                        </span>
                        <Badge variant="secondary" className="text-xs">
                            {foto.categoria ? getCategoriaLabel(foto.categoria) : '—'}
                        </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="flex items-center gap-2 text-xs text-muted-foreground">
                            <FileText className="h-4 w-4" /> Evento
                        </span>
                        <Badge variant="secondary" className="text-xs">
                            {foto.evento || '—'}
                        </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="flex items-center gap-2 text-xs text-muted-foreground">
                            <CalendarDays className="h-4 w-4" /> Fecha de registro
                        </span>
                        <span className="text-xs font-medium text-right">
                            {foto.fecha || '—'}
                        </span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="flex items-center gap-2 text-xs text-muted-foreground">
                            <CheckCircle2 className="h-4 w-4" /> Estado
                        </span>
                        <Badge className="bg-green-500 text-white text-xs">
                            {foto.esPendiente ? 'Pendiente' : 'Guardada'}
                        </Badge>
                    </div>
                </div>
            </div>

            <div>
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-bold">Nota</h3>
                    <Pencil className="h-4 w-4 text-muted-foreground" />
                </div>
                <Textarea
                    value={notaLocal}
                    placeholder="Sin nota"
                    className="text-sm"
                    onChange={(e) => handleChange(e.target.value)}
                />
                <p className="text-[10px] text-muted-foreground text-right mt-1">
                    {notaLocal.length}/255 caracteres
                </p>
            </div>
        </div>
    );
}