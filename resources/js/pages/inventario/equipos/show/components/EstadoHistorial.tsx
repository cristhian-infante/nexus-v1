import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { History, User, Clock, MessageSquare } from "lucide-react";
import { formatFechaHora } from "@/lib/formatters";
import { cn } from "@/lib/utils";

// ============================================================
//  ESTILOS POR ESTADO — con soporte DARK MODE
// ============================================================
const ESTADO_STYLE: Record<
    string,
    { dot: string; badge: string; label: string }
> = {
    DISPONIBLE: {
        dot: "bg-emerald-500",
        badge:
            "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800",
        label: "Disponible",
    },
    ASIGNADO: {
        dot: "bg-purple-500",
        badge:
            "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-400 dark:border-purple-800",
        label: "Asignado",
    },
    RESERVADO: {
        dot: "bg-blue-500",
        badge:
            "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-800",
        label: "Reservado",
    },
    INOPERATIVO: {
        dot: "bg-red-500",
        badge:
            "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-400 dark:border-red-800",
        label: "Inoperativo",
    },
    EN_MANTENIMIENTO: {
        dot: "bg-amber-500",
        badge:
            "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800",
        label: "Mantenimiento",
    },
    EN_REPARACION: {
        dot: "bg-orange-500",
        badge:
            "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/40 dark:text-orange-400 dark:border-orange-800",
        label: "Reparación",
    },
    INACTIVO: {
        dot: "bg-slate-500",
        badge:
            "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800/60 dark:text-slate-300 dark:border-slate-700",
        label: "Inactivo",
    },
    BAJA: {
        dot: "bg-gray-600",
        badge:
            "bg-gray-100 text-gray-700 border-gray-300 dark:bg-gray-800/60 dark:text-gray-300 dark:border-gray-700",
        label: "Baja",
    },
};

const DEFAULT_STYLE = {
    dot: "bg-gray-400",
    badge:
        "bg-gray-50 text-gray-600 border-gray-200 dark:bg-gray-800/60 dark:text-gray-400 dark:border-gray-700",
    label: "—",
};

// ============================================================
//  TIPOS
// ============================================================
interface HistorialItem {
    id: number;
    estado_anterior: string | null;
    estado_nuevo: string;
    motivo: string | null;
    fecha_cambio: string;
    usuario?: { id: number; name: string } | null;
}

interface Props {
    historial: HistorialItem[];
}

// ============================================================
//  COMPONENTE
// ============================================================
export function EstadoHistorial({ historial }: Props) {
    const total = historial?.length ?? 0;

    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                    <History className="size-4 text-blue-600 dark:text-blue-400" />
                    Historial de estados
                    <Badge variant="secondary" className="ml-auto text-[10px] h-5">
                        {total} {total === 1 ? "cambio" : "cambios"}
                    </Badge>
                </CardTitle>
            </CardHeader>

            <CardContent className="p-0">
                {total === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-1 py-8 text-center">
                        <History className="size-6 text-muted-foreground/40" />
                        <p className="text-xs font-medium text-muted-foreground">
                            Sin cambios de estado
                        </p>
                    </div>
                ) : (
                    <div className="relative max-h-[420px] overflow-y-auto px-4 py-3">
                        <div className="relative">
                            {/* Línea vertical */}
                            <span
                                aria-hidden
                                className="absolute left-[9px] top-2 bottom-2 w-px bg-border"
                            />

                            <ul className="space-y-2">
                                {historial.map((item) => {
                                    const s = ESTADO_STYLE[item.estado_nuevo] ?? DEFAULT_STYLE;
                                    const sa = item.estado_anterior
                                        ? ESTADO_STYLE[item.estado_anterior] ?? DEFAULT_STYLE
                                        : null;

                                    return (
                                        <li key={item.id} className="relative pl-8">
                                            {/* Nodo */}
                                            <span
                                                className={cn(
                                                    "absolute left-[3px] top-[9px] size-[13px] rounded-full border-2 border-background ring-2 ring-background",
                                                    s.dot
                                                )}
                                            />

                                            {/* Contenido */}
                                            <div className="rounded-md border bg-card px-2.5 py-1.5">
                                                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
                                                    {sa && (
                                                        <>
                                                            <Badge
                                                                variant="outline"
                                                                className={cn(
                                                                    "border h-5 px-1.5 text-[10px] font-medium",
                                                                    sa.badge
                                                                )}
                                                            >
                                                                {sa.label}
                                                            </Badge>
                                                            <span className="text-muted-foreground">
                                                                →
                                                            </span>
                                                        </>
                                                    )}
                                                    <Badge
                                                        variant="outline"
                                                        className={cn(
                                                            "border h-5 px-1.5 text-[10px] font-semibold",
                                                            s.badge
                                                        )}
                                                    >
                                                        {s.label}
                                                    </Badge>

                                                    {item.motivo && (
                                                        <>
                                                            <span className="text-muted-foreground/60">
                                                                ·
                                                            </span>
                                                            <span className="inline-flex items-center gap-1 italic text-muted-foreground">
                                                                <MessageSquare className="size-3" />
                                                                {item.motivo}
                                                            </span>
                                                        </>
                                                    )}
                                                </div>

                                                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[10px] text-muted-foreground">
                                                    {item.usuario && (
                                                        <span className="inline-flex items-center gap-1">
                                                            <User className="size-2.5" />
                                                            {item.usuario.name}
                                                        </span>
                                                    )}
                                                    <span className="inline-flex items-center gap-1">
                                                        <Clock className="size-2.5" />
                                                        {formatFechaHora(item.fecha_cambio)}
                                                    </span>
                                                </div>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}