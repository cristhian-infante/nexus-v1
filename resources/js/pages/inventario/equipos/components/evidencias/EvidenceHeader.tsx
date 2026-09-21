// components/inventario/equipos/formulario/evidencias/EvidenceHeader.tsx
import { Badge } from '@/components/ui/badge';
import { ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Props {
    totalFotos: number;
    fotosPendientes: number;
    evento: string;
    estado: string;
    /** Resumen de eventos: { 'REGISTRO_INICIAL': 2, 'ENTREGA': 1 } */
    resumenEventos?: Record<string, number>;
}

export function EvidenceHeader({ 
    totalFotos, 
    fotosPendientes, 
    evento, 
    estado,
    resumenEventos = {}
}: Props) {
    const eventosEntries = Object.entries(resumenEventos).filter(([_, count]) => count > 0);

    const eventoLabel = (ev: string) =>
        ev.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());

    return (
        <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
                <ImageIcon className="h-5 w-5 text-muted-foreground shrink-0" />
                <h3 className="text-base font-bold text-foreground">Evidencias</h3>
                <Badge variant="secondary" className="text-xs px-2 py-0.5 tabular-nums">
                    {totalFotos}
                    {fotosPendientes > 0 && (
                        <span className="ml-1 text-emerald-600">+{fotosPendientes}</span>
                    )}
                </Badge>
            </div>

            {/* Resumen de eventos (solo si hay datos) */}
            {eventosEntries.length > 0 ? (
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    {eventosEntries.map(([ev, count]) => (
                        <span
                            key={ev}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                        >
                            <span className="font-medium text-foreground">{eventoLabel(ev)}</span>
                            <span className="tabular-nums">{count}</span>
                        </span>
                    ))}
                </div>
            ) : (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>Evento: <strong className="text-foreground">{evento}</strong></span>
                    <span className="text-muted-foreground/30">|</span>
                    <span>Estado: <strong className="text-foreground">{estado}</strong></span>
                </div>
            )}
        </div>
    );
}