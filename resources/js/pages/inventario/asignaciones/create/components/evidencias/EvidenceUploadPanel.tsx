import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Upload, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
    CATEGORIAS,
    CATEGORIA_LABELS,
    EVENTOS,
    MAX_FOTOS_POR_CATEGORIA,
} from './viewer/constants';

interface Props {
    onSubir: (files: FileList, categoria: string, evento: string) => void;
    onCancelar: () => void;
    contarFotosPorCategoria: (categoria: string, evento?: string) => number;
    /** Tipo de evento bloqueado por el contexto (ej: crear equipo = REGISTRO_INICIAL) */
    tipoEventoForzado?: string;
    /** Evento activo cuando se abrió el panel desde un grupo (ej: "ENTREGA") */
    eventoActivo?: string;
}

export function EvidenceUploadPanel({
    onSubir,
    onCancelar,
    contarFotosPorCategoria,
    tipoEventoForzado,
    eventoActivo,
}: Props) {
    const [categoria, setCategoria] = useState('');
    const [evento, setEvento] = useState(tipoEventoForzado || eventoActivo || 'REGISTRO_INICIAL');

    useEffect(() => {
        if (tipoEventoForzado) {
            setEvento(tipoEventoForzado);
        } else if (eventoActivo) {
            setEvento(eventoActivo);
        }
    }, [tipoEventoForzado, eventoActivo]);

    const eventoLabel = (ev: string) =>
        ev.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, (l) => l.toUpperCase());

    // ✅ Evento efectivo (contexto > selección manual)
    const eventoEfectivo = tipoEventoForzado || eventoActivo || evento;

    // ✅ Mostrar el select SOLO si no hay contexto
    const mostrarSelectorEvento = !tipoEventoForzado && !eventoActivo;

    // ✅ Restantes para la categoría + evento seleccionado
    const restantesCategoria = categoria
        ? MAX_FOTOS_POR_CATEGORIA - contarFotosPorCategoria(categoria, eventoEfectivo)
        : null;

    const categoriaLlena = restantesCategoria !== null && restantesCategoria <= 0;

    const handleSeleccionar = () => {
        if (!categoria || categoriaLlena) return;

        const input = document.createElement('input');
        input.type = 'file';
        input.multiple = true;
        input.accept = 'image/*';
        input.onchange = (e) => {
            if ((e.target as HTMLInputElement).files) {
                onSubir(
                    (e.target as HTMLInputElement).files!,
                    categoria,
                    eventoEfectivo
                );
                setCategoria('');
            }
        };
        input.click();
    };

    return (
        <div className="rounded-lg border bg-muted/30 p-4 mb-3 animate-in slide-in-from-top-2 duration-200">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <Upload className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold">Agregar evidencia</span>
                </div>
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={onCancelar}
                >
                    <X className="h-4 w-4" />
                </Button>
            </div>

            {/* Grid de campos */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Categoría */}
                <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        Categoría
                    </Label>
                    <select
                        value={categoria}
                        onChange={(e) => setCategoria(e.target.value)}
                        className={cn(
                            'w-full h-10 text-sm rounded-md border bg-background px-3 focus:outline-none focus:ring-2 focus:ring-ring transition-all',
                            categoriaLlena && 'border-red-300'
                        )}
                    >
                        <option value="">Selecciona...</option>
                        {CATEGORIAS.map((cat) => {
                            const usadas = contarFotosPorCategoria(cat, eventoEfectivo);
                            const llena = usadas >= MAX_FOTOS_POR_CATEGORIA;
                            return (
                                <option key={cat} value={cat} disabled={llena}>
                                    {CATEGORIA_LABELS[cat]} ({usadas}/{MAX_FOTOS_POR_CATEGORIA})
                                    {llena ? ' — lleno' : ''}
                                </option>
                            );
                        })}
                    </select>
                    {categoria && restantesCategoria !== null && (
                        <p
                            className={cn(
                                'text-[10px]',
                                categoriaLlena ? 'text-red-600' : 'text-muted-foreground'
                            )}
                        >
                            {categoriaLlena
                                ? 'Esta categoría está llena para este evento'
                                : `Puedes agregar ${restantesCategoria} foto${restantesCategoria !== 1 ? 's' : ''} más`}
                        </p>
                    )}
                </div>

                {/* Tipo de evento */}
                <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        Tipo de evento
                    </Label>
                    {mostrarSelectorEvento ? (
                        <select
                            value={evento}
                            onChange={(e) => setEvento(e.target.value)}
                            className="w-full h-10 text-sm rounded-md border bg-background px-3 focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                        >
                            {EVENTOS.map((ev) => (
                                <option key={ev} value={ev}>
                                    {eventoLabel(ev)}
                                </option>
                            ))}
                        </select>
                    ) : (
                        <>
                            <div className="w-full h-10 flex items-center gap-2 px-3 text-sm rounded-md border bg-muted/60">
                                <span className="font-medium truncate">
                                    {eventoLabel(eventoEfectivo)}
                                </span>
                            </div>
                            <p className="text-[10px] text-muted-foreground">
                                {tipoEventoForzado
                                    ? 'Bloqueado por el contexto'
                                    : 'Del grupo seleccionado'}
                            </p>
                        </>
                    )}
                </div>

                {/* Botón subir */}
                <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide opacity-0">
                        .
                    </Label>
                    <Button
                        type="button"
                        className="w-full h-10"
                        disabled={!categoria || categoriaLlena}
                        onClick={handleSeleccionar}
                    >
                        <Upload className="h-4 w-4 mr-1.5" />
                        Seleccionar fotos
                    </Button>
                </div>
            </div>
        </div>
    );
}