import { Plus } from 'lucide-react';
import { EvidenceCard } from './EvidenceCard';

interface Props {
    fotosExistentes: any[];
    fotosPendientes: any[];
    onVerExistente: (id: number) => void;
    onVerPendiente: (id: string) => void;
    onReemplazarExistente: (id: number) => void;
    onReemplazarPendiente: (id: string) => void;
    onEliminarExistente: (id: number) => void;
    onEliminarPendiente: (id: string) => void;
    onAgregar: () => void;
    maxFotos: number;
}

export function EvidenceGallery({ fotosExistentes, fotosPendientes, onVerExistente, onVerPendiente, onReemplazarExistente, onReemplazarPendiente, onEliminarExistente, onEliminarPendiente, onAgregar, maxFotos }: Props) {
    const total = fotosExistentes.filter(f => !f.eliminada).length + fotosPendientes.length;
    const hayEspacio = total < maxFotos;

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 py-4">
            {fotosExistentes.filter(f => !f.eliminada).map((foto) => (
                <EvidenceCard
                    key={foto.id}
                    foto={foto}
                    esPendiente={false}
                    onVer={() => onVerExistente(Number(foto.id))}
                    onReemplazar={() => onReemplazarExistente(Number(foto.id))}
                    onEliminar={() => onEliminarExistente(Number(foto.id))}
                />
            ))}

            {fotosPendientes.map((foto) => (
                <EvidenceCard
                    key={foto.id}
                    foto={foto}
                    esPendiente={true}
                    onVer={() => onVerPendiente(foto.id)}
                    onReemplazar={() => onReemplazarPendiente(foto.id)}
                    onEliminar={() => onEliminarPendiente(foto.id)}
                />
            ))}

            {hayEspacio && (
                <button
                    onClick={onAgregar}
                    className="aspect-[16/9] rounded-lg border-2 border-dashed border-muted-foreground/30 hover:border-primary/50 transition-colors flex flex-col items-center justify-center text-muted-foreground hover:text-primary"
                >
                    <Plus className="h-6 w-6 mb-1" />
                    <span className="text-xs">Agregar más</span>
                </button>
            )}
        </div>
    );
}