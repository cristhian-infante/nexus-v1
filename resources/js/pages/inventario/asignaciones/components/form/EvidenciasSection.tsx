// components/inventario/asignaciones/Evidencias/EvidenciasSection.tsx

import { useState, useRef } from "react";
import { Camera, ImagePlus, Trash2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { CATEGORIAS_EVIDENCIA, EvidenciaArchivo, MAX_EVIDENCIAS, MAX_EVIDENCIAS_POR_CATEGORIA, MAX_TAMANO_MB } from "../../types";
import { CategoriaEvidencia } from "./CategoriaEvidencia";

interface EvidenciasSectionProps {
    evidencias: EvidenciaArchivo[];
    onEvidenciasChange: (evidencias: EvidenciaArchivo[]) => void;
    onEditNota: (id: string, nota: string) => void;
}

export function EvidenciasSection({ evidencias, onEvidenciasChange, onEditNota }: EvidenciasSectionProps) {
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const cameraInputRef = useRef<HTMLInputElement>(null);

    const getConteoPorCategoria = (categoria: string) => {
        return evidencias.filter((e) => e.categoria === categoria).length;
    };

    const getCategoriasCompletas = () => {
        return CATEGORIAS_EVIDENCIA.filter(
            (cat) => getConteoPorCategoria(cat.value) === MAX_EVIDENCIAS_POR_CATEGORIA
        ).length;
    };

    const getEspacioRestante = () => MAX_EVIDENCIAS - evidencias.length;
    const todasCompletas = evidencias.length === MAX_EVIDENCIAS;

    const agregarEvidencias = (archivos: FileList | File[] | null) => {
        if (!archivos) return;
        const lista = Array.from(archivos);
        const espacioDisponible = getEspacioRestante();

        if (espacioDisponible <= 0) {
            toast.error(`Máximo ${MAX_EVIDENCIAS} fotos por asignación (2 por categoría)`);
            return;
        }

        const validos: EvidenciaArchivo[] = [];
        for (const file of lista) {
            if (validos.length >= espacioDisponible) {
                toast.warning(`Solo se agregaron ${espacioDisponible} foto(s); llegaste al máximo de ${MAX_EVIDENCIAS}`);
                break;
            }
            if (!file.type.startsWith("image/")) {
                toast.error(`${file.name} no es una imagen válida`);
                continue;
            }
            if (file.size > MAX_TAMANO_MB * 1024 * 1024) {
                toast.error(`${file.name} supera los ${MAX_TAMANO_MB} MB`);
                continue;
            }

            const categoriaConEspacio = CATEGORIAS_EVIDENCIA.find(
                (cat) => getConteoPorCategoria(cat.value) < MAX_EVIDENCIAS_POR_CATEGORIA
            );

            if (!categoriaConEspacio) {
                toast.error(`Todas las categorías ya tienen ${MAX_EVIDENCIAS_POR_CATEGORIA} fotos`);
                break;
            }

            validos.push({
                id: crypto.randomUUID(),
                file,
                preview: URL.createObjectURL(file),
                categoria: "OTRO",
                nota: "",
            });
        }

        if (validos.length > 0) {
            onEvidenciasChange([...evidencias, ...validos]);
            toast.success(`${validos.length} foto(s) agregada(s) correctamente`);
        }
    };

    const quitarEvidencia = (id: string) => {
        const objetivo = evidencias.find((e) => e.id === id);
        if (objetivo) URL.revokeObjectURL(objetivo.preview);
        onEvidenciasChange(evidencias.filter((e) => e.id !== id));
    };

    const cambiarCategoria = (id: string, nuevaCategoria: string) => {
        const evidenciaActual = evidencias.find((e) => e.id === id);
        if (!evidenciaActual || evidenciaActual.categoria === nuevaCategoria) return;

        const countEnCategoria = evidencias.filter(
            (e) => e.categoria === nuevaCategoria && e.id !== id
        ).length;

        if (countEnCategoria >= MAX_EVIDENCIAS_POR_CATEGORIA) {
            const categoriaLabel = CATEGORIAS_EVIDENCIA.find((c) => c.value === nuevaCategoria)?.label || nuevaCategoria;
            toast.error(`Máximo ${MAX_EVIDENCIAS_POR_CATEGORIA} fotos por categoría (${categoriaLabel})`);
            return;
        }

        onEvidenciasChange(
            evidencias.map((e) => (e.id === id ? { ...e, categoria: nuevaCategoria } : e))
        );
    };

    const limpiarTodas = () => {
        if (evidencias.length === 0) return;
        if (window.confirm("¿Estás seguro de eliminar todas las fotos?")) {
            evidencias.forEach((e) => URL.revokeObjectURL(e.preview));
            onEvidenciasChange([]);
            toast.info("Todas las fotos eliminadas");
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setDragActive(false);
        agregarEvidencias(e.dataTransfer.files);
    };

    const isMobile = () => {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    };

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
                <Label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <Camera className="h-4 w-4" />
                    Evidencia fotográfica
                    <span className="text-muted-foreground font-normal text-sm">(opcional)</span>
                </Label>
                <div className="flex items-center gap-2 flex-wrap">
                    {evidencias.length > 0 && (
                        <>
                            <Badge variant="outline" className="text-xs">
                                {getCategoriasCompletas()}/{CATEGORIAS_EVIDENCIA.length} cat.
                            </Badge>
                            {todasCompletas && (
                                <Badge variant="default" className="text-xs bg-emerald-500">
                                    <CheckCircle2 className="h-3 w-3 mr-1" />
                                    Completas
                                </Badge>
                            )}
                            <Badge variant={getEspacioRestante() > 0 ? "secondary" : "destructive"} className="text-xs">
                                {getEspacioRestante() > 0 ? `${getEspacioRestante()} rest.` : "Lleno"}
                            </Badge>
                        </>
                    )}
                    <span className="text-sm text-muted-foreground tabular-nums">
                        {evidencias.length}/{MAX_EVIDENCIAS}
                    </span>
                    {evidencias.length > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={limpiarTodas}
                            className="h-6 px-2 text-xs text-muted-foreground hover:text-destructive"
                        >
                            <Trash2 className="h-3 w-3 mr-1" />
                            Limpiar
                        </Button>
                    )}
                </div>
            </div>

            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={(e) => {
                    agregarEvidencias(e.target.files);
                    e.target.value = "";
                }}
            />
            <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                hidden
                onChange={(e) => {
                    agregarEvidencias(e.target.files);
                    e.target.value = "";
                }}
            />

            {todasCompletas ? (
                <div className="w-full flex items-center justify-center gap-2 rounded-lg border-2 border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20 py-3 px-4 text-sm text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-5 w-5" />
                    <span className="font-medium">Todas las categorías completas</span>
                    <span className="text-xs text-muted-foreground">({MAX_EVIDENCIAS} fotos)</span>
                </div>
            ) : (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button
                            type="button"
                            className={cn(
                                "w-full flex items-center justify-center gap-3 rounded-lg border-2 border-dashed transition-all",
                                dragActive
                                    ? "border-primary bg-primary/5 text-primary py-6"
                                    : "hover:border-muted-foreground/50 hover:bg-muted/30 py-4"
                            )}
                            onDragOver={(e) => {
                                e.preventDefault();
                                setDragActive(true);
                            }}
                            onDragLeave={() => setDragActive(false)}
                            onDrop={handleDrop}
                        >
                            <ImagePlus className={cn("h-6 w-6", dragActive ? "text-primary" : "text-muted-foreground")} />
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span>{isMobile() ? "Agregar fotos" : "Arrastra fotos o haz clic"}</span>
                                <span className="text-xs text-muted-foreground/60">
                                    ({getEspacioRestante()} restantes · {MAX_TAMANO_MB}MB max.)
                                </span>
                            </div>
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="center" className="w-56">
                        <DropdownMenuItem onClick={() => fileInputRef.current?.click()}>
                            Galería
                        </DropdownMenuItem>
                        {isMobile() && (
                            <DropdownMenuItem onClick={() => cameraInputRef.current?.click()}>
                                Tomar foto
                            </DropdownMenuItem>
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>
            )}

            {evidencias.length > 0 && (
                <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                    {CATEGORIAS_EVIDENCIA.map((cat) => {
                        const evidenciasCategoria = evidencias.filter((e) => e.categoria === cat.value);
                        if (evidenciasCategoria.length === 0) return null;

                        return (
                            <CategoriaEvidencia
                                key={cat.value}
                                categoria={cat}
                                evidencias={evidenciasCategoria}
                                onQuitar={quitarEvidencia}
                                onCambiarCategoria={cambiarCategoria}
                                onEditNota={onEditNota}
                                getConteoPorCategoria={getConteoPorCategoria}
                            />
                        );
                    })}
                </div>
            )}
        </div>
    );
}