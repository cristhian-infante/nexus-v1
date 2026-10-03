import { useEffect, useState } from 'react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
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
    const [evento, setEvento] = useState(
        tipoEventoForzado || eventoActivo || 'REGISTRO_INICIAL',
    );

    useEffect(() => {
        if (tipoEventoForzado) {
            setEvento(tipoEventoForzado);
        } else if (eventoActivo) {
            setEvento(eventoActivo);
        }
    }, [tipoEventoForzado, eventoActivo]);

    const eventoLabel = (ev: string) =>
        ev
            .replace(/_/g, ' ')
            .toLowerCase()
            .replace(/\b\w/g, (l) => l.toUpperCase());

    // ✅ Evento efectivo (contexto > selección manual)
    const eventoEfectivo = tipoEventoForzado || eventoActivo || evento;

    // ✅ Mostrar el select SOLO si no hay contexto
    const mostrarSelectorEvento = !tipoEventoForzado && !eventoActivo;

    // ✅ Restantes para la categoría + evento seleccionado
    const restantesCategoria = categoria
        ? MAX_FOTOS_POR_CATEGORIA -
          contarFotosPorCategoria(categoria, eventoEfectivo)
        : null;

    const categoriaLlena =
        restantesCategoria !== null && restantesCategoria <= 0;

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
                    eventoEfectivo,
                );
                setCategoria('');
            }
        };
        input.click();
    };

    return (
        <div className="mb-3 animate-in rounded-lg border bg-muted/30 p-4 duration-200 slide-in-from-top-2">
            {/* Header */}
            <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Upload className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold">
                        Agregar evidencia
                    </span>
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
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {/* Categoría */}
                <div className="space-y-1.5">
                    <Label className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                        Categoría
                    </Label>
                    <Select
                        value={categoria || undefined}
                        onValueChange={setCategoria}
                    >
                        <SelectTrigger
                            className={cn(
                                'h-10 w-full',
                                categoriaLlena && 'border-red-300',
                            )}
                        >
                            <SelectValue placeholder="Selecciona..." />
                        </SelectTrigger>
                        <SelectContent>
                            {CATEGORIAS.map((cat) => {
                                const usadas = contarFotosPorCategoria(
                                    cat,
                                    eventoEfectivo,
                                );
                                const llena = usadas >= MAX_FOTOS_POR_CATEGORIA;
                                return (
                                    <SelectItem
                                        key={cat}
                                        value={cat}
                                        disabled={llena}
                                    >
                                        {CATEGORIA_LABELS[cat]}
                                        <span className="ml-auto pl-3 text-xs text-muted-foreground tabular-nums">
                                            {usadas}/{MAX_FOTOS_POR_CATEGORIA}
                                            {llena ? ' · lleno' : ''}
                                        </span>
                                    </SelectItem>
                                );
                            })}
                        </SelectContent>
                    </Select>
                    {categoria && restantesCategoria !== null && (
                        <p
                            className={cn(
                                'text-[10px]',
                                categoriaLlena
                                    ? 'text-red-600'
                                    : 'text-muted-foreground',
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
                    <Label className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                        Tipo de evento
                    </Label>
                    {mostrarSelectorEvento ? (
                        <Select value={evento} onValueChange={setEvento}>
                            <SelectTrigger className="h-10 w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {EVENTOS.map((ev) => (
                                    <SelectItem key={ev} value={ev}>
                                        {eventoLabel(ev)}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    ) : (
                        <>
                            <div className="flex h-10 w-full items-center gap-2 rounded-md border bg-muted/60 px-3 text-sm">
                                <span className="truncate font-medium">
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
                    <Label className="text-xs font-medium tracking-wide text-muted-foreground uppercase opacity-0">
                        .
                    </Label>
                    <Button
                        type="button"
                        className="h-10 w-full"
                        disabled={!categoria || categoriaLlena}
                        onClick={handleSeleccionar}
                    >
                        <Upload className="mr-1.5 h-4 w-4" />
                        Seleccionar fotos
                    </Button>
                </div>
            </div>
        </div>
    );
}
