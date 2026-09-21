import { useEffect, useState } from 'react';
import {
    ChevronDown,
    ChevronRight,
    PackageOpen,
    Undo2,
    Tag,
    RefreshCw,
    AlertTriangle,
    Info,
    FileText,
    Laptop,
    User,
    Calendar,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import { EvidenceCard } from './EvidenceCard';

// ============================================================
//  Configuración visual por tipo de evento
// ============================================================
const EVENTO_CONFIG: Record<
    string,
    {
        label: string;
        icon: React.ReactNode;
        headerClass: string;
        dotClass: string;
    }
> = {
    REGISTRO_INICIAL: {
        label: 'Registro Inicial',
        icon: <Tag className="h-3.5 w-3.5" />,
        headerClass: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
        dotClass: 'bg-emerald-500 border-emerald-200 dark:border-emerald-800',
    },
    ENTREGA: {
        label: 'Entrega',
        icon: <PackageOpen className="h-3.5 w-3.5" />,
        headerClass: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/30',
        dotClass: 'bg-blue-500 border-blue-200 dark:border-blue-800',
    },
    DEVOLUCION: {
        label: 'Devolución',
        icon: <Undo2 className="h-3.5 w-3.5" />,
        headerClass: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30',
        dotClass: 'bg-amber-500 border-amber-200 dark:border-amber-800',
    },
    MANTENIMIENTO: {
        label: 'Mantenimiento',
        icon: <RefreshCw className="h-3.5 w-3.5" />,
        headerClass: 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/30',
        dotClass: 'bg-purple-500 border-purple-200 dark:border-purple-800',
    },
    BAJA: {
        label: 'Baja',
        icon: <AlertTriangle className="h-3.5 w-3.5" />,
        headerClass: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/30',
        dotClass: 'bg-red-500 border-red-200 dark:border-red-800',
    },
    INSPECCION: {
        label: 'Inspección',
        icon: <Info className="h-3.5 w-3.5" />,
        headerClass: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/30',
        dotClass: 'bg-cyan-500 border-cyan-200 dark:border-cyan-800',
    },
};

const getEventoConfig = (evento: string) =>
    EVENTO_CONFIG[evento] ?? {
        label: evento,
        icon: <FileText className="h-3.5 w-3.5" />,
        headerClass: 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/30',
        dotClass: 'bg-gray-500 border-gray-200 dark:border-gray-800',
    };

// ============================================================
//  Utilidad: formatear fecha
// ============================================================
const formatFecha = (fecha: string | null | undefined): string => {
    if (!fecha) return 'Sin fecha';
    try {
        return new Date(fecha).toLocaleDateString('es-PE', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    } catch {
        return 'Sin fecha';
    }
};

// ============================================================
//  Tipos
// ============================================================
export type ContextoEvidencia = 'equipo' | 'asignacion';

interface Props {
    evento: string;
    contexto: ContextoEvidencia;
    fotos: any[];
    fecha?: string | null;
    esUltimo?: boolean;
    /** ✅ Nombre de la persona (solo para eventos de asignación) */
    personaNombre?: string | null;
    onVerExistente: (id: number) => void;
    onVerPendiente: (id: string) => void;
    onReemplazarExistente: (id: number) => void;
    onReemplazarPendiente: (id: string) => void;
    onEliminarExistente: (id: number) => void;
    onEliminarPendiente: (id: string) => void;
    onAgregar: () => void;
}

// ============================================================
//  Componente: Timeline Item
// ============================================================
export function EvidenceGroup({
    evento,
    contexto,
    fotos,
    fecha,
    esUltimo = false,
    personaNombre,
    onVerExistente,
    onVerPendiente,
    onReemplazarExistente,
    onReemplazarPendiente,
    onEliminarExistente,
    onEliminarPendiente,
    onAgregar,
}: Props) {
    // Colapsado por defecto
    const [abierto, setAbierto] = useState(false);

    const config = getEventoConfig(evento);
    const total = fotos.length;

    // Auto-expandir si hay fotos pendientes de subir
    const tienePendientes = fotos.some((f) => f.esPendiente);
    useEffect(() => {
        if (tienePendientes) {
            setAbierto(true);
        }
    }, [tienePendientes]);

    if (total === 0) return null;

    return (
        <div className="relative pl-8">
            {/* Línea vertical conectora */}
            {!esUltimo && (
                <div className="absolute left-[11px] top-8 bottom-0 w-px bg-border" />
            )}

            {/* Dot del timeline */}
            <div
                className={cn(
                    'absolute left-0 top-3 h-[22px] w-[22px] rounded-full border-2 border-background',
                    'flex items-center justify-center',
                    config.dotClass
                )}
            >
                <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
            </div>

            {/* Contenido del hito */}
            <div className="pb-5">
                <Collapsible open={abierto} onOpenChange={setAbierto}>
                    {/* Header del hito */}
                    <CollapsibleTrigger asChild>
                        <button
                            type="button"
                            className="w-full flex items-start justify-between gap-3 text-left group rounded-md transition-colors hover:bg-muted/30 p-1.5 -ml-1.5"
                        >
                            <div className="flex items-start gap-3 min-w-0 flex-1">
                                {/* Icono del evento */}
                                <span
                                    className={cn(
                                        'flex items-center justify-center h-8 w-8 rounded-lg border shrink-0',
                                        config.headerClass
                                    )}
                                >
                                    {config.icon}
                                </span>

                                {/* Título + meta */}
                                <div className="min-w-0 flex-1 pt-0.5">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <h4 className="text-sm font-semibold text-foreground">
                                            {config.label}
                                        </h4>
                                        <span className="text-xs text-muted-foreground tabular-nums">
                                            · {total} foto{total !== 1 ? 's' : ''}
                                        </span>
                                        {tienePendientes && (
                                            <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                                                · por guardar
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2 mt-0.5 text-[11px] text-muted-foreground">
                                        <Calendar className="h-3 w-3" />
                                        <span>{formatFecha(fecha)}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Contexto + chevron */}
                            <div className="flex items-center gap-2 shrink-0 pt-1">
                                {contexto === 'equipo' ? (
                                    <Badge
                                        variant="outline"
                                        className="text-[10px] h-5 px-1.5 gap-1 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                                    >
                                        <Laptop className="h-2.5 w-2.5" />
                                        Equipo
                                    </Badge>
                                ) : (
                                    <Badge
                                        variant="outline"
                                        className="text-[10px] h-5 px-1.5 gap-1 border-blue-300 dark:border-blue-800 text-blue-600 dark:text-blue-400 max-w-[180px]"
                                        title={personaNombre || 'Asignación'}
                                    >
                                        <User className="h-2.5 w-2.5 shrink-0" />
                                        <span className="truncate">
                                            {personaNombre || 'Asignación'}
                                        </span>
                                    </Badge>
                                )}
                                <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                                    {abierto ? (
                                        <ChevronDown className="h-4 w-4" />
                                    ) : (
                                        <ChevronRight className="h-4 w-4" />
                                    )}
                                </span>
                            </div>
                        </button>
                    </CollapsibleTrigger>

                    {/* Grid de fotos */}
                    <CollapsibleContent>
                        <div className="mt-3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                            {fotos.map((foto) => (
                                <EvidenceCard
                                    key={foto.esPendiente ? foto.id : `existente-${foto.id}`}
                                    foto={foto}
                                    esPendiente={!!foto.esPendiente}
                                    onVer={() =>
                                        foto.esPendiente
                                            ? onVerPendiente(foto.id)
                                            : onVerExistente(Number(foto.id))
                                    }
                                    onReemplazar={() =>
                                        foto.esPendiente
                                            ? onReemplazarPendiente(foto.id)
                                            : onReemplazarExistente(Number(foto.id))
                                    }
                                    onEliminar={() =>
                                        foto.esPendiente
                                            ? onEliminarPendiente(foto.id)
                                            : onEliminarExistente(Number(foto.id))
                                    }
                                />
                            ))}

                            {/* Card "Agregar" */}
                            <button
                                type="button"
                                onClick={onAgregar}
                                className="aspect-[16/9] rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors flex flex-col items-center justify-center text-muted-foreground hover:text-primary gap-1"
                            >
                                <span className="text-2xl leading-none">+</span>
                                <span className="text-[10px]">Agregar</span>
                            </button>
                        </div>
                    </CollapsibleContent>
                </Collapsible>
            </div>
        </div>
    );
}