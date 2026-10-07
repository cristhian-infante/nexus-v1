// components/inventario/asignaciones/Evidencias/CategoriaEvidencia.tsx

import { useState } from 'react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    ChevronDown,
    ChevronRight,
    CheckCircle2,
    AlertCircle,
    Trash2,
    Edit2,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import {
    CATEGORIAS_EVIDENCIA,
    EvidenciaArchivo,
    MAX_EVIDENCIAS_POR_CATEGORIA,
} from '../../types';

interface CategoriaEvidenciaProps {
    categoria: { value: string; label: string; icon?: string };
    evidencias: EvidenciaArchivo[];
    onQuitar: (id: string) => void;
    onCambiarCategoria: (id: string, categoria: string) => void;
    onEditNota: (id: string, nota: string) => void;
    getConteoPorCategoria: (categoria: string) => number;
}

export function CategoriaEvidencia({
    categoria,
    evidencias,
    onQuitar,
    onCambiarCategoria,
    onEditNota,
    getConteoPorCategoria,
}: CategoriaEvidenciaProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const count = evidencias.length;
    const isCompleta = count === MAX_EVIDENCIAS_POR_CATEGORIA;
    const isExcedida = count > MAX_EVIDENCIAS_POR_CATEGORIA;

    return (
        <Collapsible
            open={isExpanded}
            onOpenChange={setIsExpanded}
            className="overflow-hidden rounded-lg border"
        >
            <CollapsibleTrigger asChild>
                <button
                    className={cn(
                        'flex w-full items-center justify-between px-3 py-2 text-left transition-colors hover:bg-muted/50',
                        isExcedida && 'border-destructive',
                    )}
                >
                    <div className="flex min-w-0 items-center gap-2">
                        <span className="text-muted-foreground">
                            {categoria.icon}
                        </span>
                        <span className="truncate text-sm font-medium">
                            {categoria.label}
                        </span>
                        <Badge
                            variant={
                                isExcedida
                                    ? 'destructive'
                                    : isCompleta
                                      ? 'default'
                                      : 'secondary'
                            }
                            className="h-5 px-1.5 text-[10px]"
                        >
                            {count}/{MAX_EVIDENCIAS_POR_CATEGORIA}
                        </Badge>
                        {isCompleta && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        )}
                        {isExcedida && (
                            <AlertCircle className="h-3.5 w-3.5 text-destructive" />
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                            {count} foto{count !== 1 ? 's' : ''}
                        </span>
                        {isExpanded ? (
                            <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        ) : (
                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        )}
                    </div>
                </button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-2 px-3 pt-1 pb-3">
                <div className="grid grid-cols-2 gap-2">
                    {evidencias.map((ev) => (
                        <div
                            key={ev.id}
                            className="group relative overflow-hidden rounded-lg border bg-muted/30"
                        >
                            <div className="relative aspect-video">
                                <img
                                    src={ev.preview}
                                    alt={ev.file.name}
                                    className="h-full w-full object-cover"
                                    onError={(e) => {
                                        const target =
                                            e.target as HTMLImageElement;
                                        target.src = '/placeholder-image.png';
                                    }}
                                />
                                <div className="absolute inset-0 flex items-center justify-center gap-1.5 bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onEditNota(ev.id, ev.nota)
                                        }
                                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-black transition-colors hover:bg-white"
                                        title="Agregar/editar nota"
                                    >
                                        <Edit2 className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => onQuitar(ev.id)}
                                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-red-600 transition-colors hover:bg-white"
                                        title="Eliminar imagen"
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                                {ev.nota && (
                                    <div className="absolute right-1 bottom-1 left-1 truncate rounded bg-black/70 px-1.5 py-0.5 text-[10px] text-white">
                                        {ev.nota}
                                    </div>
                                )}
                            </div>
                            <div className="flex items-center gap-0.5 border-t bg-background px-1 py-0.5">
                                <Select
                                    value={ev.categoria}
                                    onValueChange={(v) =>
                                        onCambiarCategoria(ev.id, v)
                                    }
                                >
                                    <SelectTrigger
                                        size="sm"
                                        className="h-7 flex-1 border-0 bg-transparent px-1.5 text-[11px] font-medium shadow-none focus-visible:ring-0 dark:bg-transparent"
                                        aria-label="Categoría de la foto"
                                    >
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {CATEGORIAS_EVIDENCIA.map((c) => {
                                            const countCat =
                                                getConteoPorCategoria(c.value);
                                            const llena =
                                                countCat >=
                                                    MAX_EVIDENCIAS_POR_CATEGORIA &&
                                                ev.categoria !== c.value;
                                            return (
                                                <SelectItem
                                                    key={c.value}
                                                    value={c.value}
                                                    disabled={llena}
                                                    className="text-xs"
                                                >
                                                    {c.label}
                                                    {llena && (
                                                        <span className="ml-auto pl-3 text-[10px] text-muted-foreground">
                                                            lleno
                                                        </span>
                                                    )}
                                                </SelectItem>
                                            );
                                        })}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    ))}
                </div>
            </CollapsibleContent>
        </Collapsible>
    );
}
