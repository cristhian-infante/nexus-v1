// components/inventario/asignaciones/Evidencias/CategoriaEvidencia.tsx

import { useState } from "react";
import { ChevronDown, ChevronRight, CheckCircle2, AlertCircle, Trash2, Edit2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import { CATEGORIAS_EVIDENCIA, EvidenciaArchivo, MAX_EVIDENCIAS_POR_CATEGORIA } from "../../types";

interface CategoriaEvidenciaProps {
    categoria: { value: string; label: string; icon: string };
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
        <Collapsible open={isExpanded} onOpenChange={setIsExpanded} className="border rounded-lg overflow-hidden">
            <CollapsibleTrigger asChild>
                <button
                    className={cn(
                        "w-full flex items-center justify-between px-3 py-2 hover:bg-muted/50 transition-colors text-left",
                        isExcedida && "border-destructive"
                    )}
                >
                    <div className="flex items-center gap-2 min-w-0">
                        <span className="text-muted-foreground">{categoria.icon}</span>
                        <span className="text-sm font-medium truncate">{categoria.label}</span>
                        <Badge variant={isExcedida ? "destructive" : isCompleta ? "default" : "secondary"} className="text-[10px] h-5 px-1.5">
                            {count}/{MAX_EVIDENCIAS_POR_CATEGORIA}
                        </Badge>
                        {isCompleta && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                        {isExcedida && <AlertCircle className="h-3.5 w-3.5 text-destructive" />}
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                            {count} foto{count !== 1 ? "s" : ""}
                        </span>
                        {isExpanded ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
                    </div>
                </button>
            </CollapsibleTrigger>
            <CollapsibleContent className="px-3 pb-3 pt-1 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                    {evidencias.map((ev) => (
                        <div key={ev.id} className="group relative rounded-lg border overflow-hidden bg-muted/30">
                            <div className="aspect-video relative">
                                <img
                                    src={ev.preview}
                                    alt={ev.file.name}
                                    className="h-full w-full object-cover"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.src = "/placeholder-image.png";
                                    }}
                                />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => onEditNota(ev.id, ev.nota)}
                                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-black hover:bg-white transition-colors"
                                        title="Agregar/editar nota"
                                    >
                                        <Edit2 className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => onQuitar(ev.id)}
                                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-red-600 hover:bg-white transition-colors"
                                        title="Eliminar imagen"
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                                {ev.nota && (
                                    <div className="absolute bottom-1 left-1 right-1 bg-black/70 text-white text-[10px] py-0.5 px-1.5 rounded truncate">
                                        {ev.nota}
                                    </div>
                                )}
                            </div>
                            <div className="flex items-center gap-0.5 px-1 py-0.5 bg-background border-t">
                                <select
                                    value={ev.categoria}
                                    onChange={(e) => onCambiarCategoria(ev.id, e.target.value)}
                                    className="flex-1 bg-transparent border-0 text-[10px] focus:ring-0 focus:outline-none truncate"
                                >
                                    {CATEGORIAS_EVIDENCIA.map((c) => {
                                        const countCat = getConteoPorCategoria(c.value);
                                        const isDisabled = countCat >= MAX_EVIDENCIAS_POR_CATEGORIA && ev.categoria !== c.value;
                                        return (
                                            <option key={c.value} value={c.value} disabled={isDisabled}>
                                                {c.label}
                                            </option>
                                        );
                                    })}
                                </select>
                            </div>
                        </div>
                    ))}
                </div>
            </CollapsibleContent>
        </Collapsible>
    );
}