// resources/js/pages/dashboard/components/EquipoCard.tsx
import { Link } from '@inertiajs/react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, ChevronRight, Clock, AlertTriangle, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getTipoIcon, getEstadoColor, getEstadoLabel, formatDate, formatDateShort } from '../helpers';
import type { Asignacion } from '../types';

interface EquipoCardProps {
    asignacion: Asignacion;
    isExpanded: boolean;
    onToggle: () => void;
}

/**
 * Construye el nombre visible del equipo para el usuario.
 * Prioridad: modelo → tipo + fabricante → etiqueta
 */
function getNombreVisible(equipo: NonNullable<Asignacion['equipo']>): string {
    if (equipo.modelo?.nombre) return equipo.modelo.nombre;
    if (equipo.tipo_activo?.nombre && equipo.fabricante?.nombre) {
        return `${equipo.tipo_activo.nombre} ${equipo.fabricante.nombre}`;
    }
    if (equipo.tipo_activo?.nombre) return equipo.tipo_activo.nombre;
    return equipo.etiqueta;
}

/**
 * Construye el subtítulo: "Laptop · Lenovo"
 */
function getSubtitulo(equipo: NonNullable<Asignacion['equipo']>): string {
    const partes = [equipo.tipo_activo?.nombre, equipo.fabricante?.nombre].filter(Boolean);
    return partes.join(' · ') || 'Equipo';
}

export function EquipoCard({ asignacion, isExpanded, onToggle }: EquipoCardProps) {
    const equipo = asignacion.equipo;
    if (!equipo) return null;

    const Icon = getTipoIcon(equipo.tipo_activo?.nombre || '');
    const fechaAsignacion = asignacion.fecha_asignacion || asignacion.created_at;

    const nombreVisible = getNombreVisible(equipo);
    const subtitulo = getSubtitulo(equipo);

    // ✅ Indicador visual de vencimiento
    const vencimiento = (() => {
        if (!asignacion.fecha_devolucion_estimada) return null;
        const hoy = new Date();
        const limite = new Date(asignacion.fecha_devolucion_estimada);
        const diffDias = Math.ceil((limite.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDias < 0) return { label: `Vencido hace ${Math.abs(diffDias)}d`, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-500/10', icon: AlertTriangle };
        if (diffDias === 0) return { label: 'Vence hoy', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500/10', icon: Clock };
        if (diffDias <= 7) return { label: `Vence en ${diffDias}d`, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500/10', icon: Clock };
        return { label: `Vence en ${diffDias}d`, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10', icon: Clock };
    })();

    return (
        <Card className={cn(
            "group overflow-hidden border shadow-sm transition-all hover:shadow-md",
            isExpanded && "ring-1 ring-primary/20"
        )}>
            <CardContent className="p-0">
                {/* HEADER DE LA CARD */}
                <div
                    className="flex cursor-pointer items-start justify-between gap-4 p-4"
                    onClick={onToggle}
                >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted/50 transition-colors group-hover:bg-primary/10">
                            <Icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" />
                        </div>
                        <div className="min-w-0">
                            {/* ✅ Título: modelo comercial (o fallback) */}
                            <h4 className="truncate font-semibold tracking-tight">
                                {subtitulo}
                            </h4>
                            {/* ✅ Subtítulo: "Laptop · Lenovo" */}
                            <p className="truncate text-xs text-muted-foreground">
                                {nombreVisible}
                            </p>
                        </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                        <Badge className={cn("text-[10px] px-2 py-0.5 h-5 font-medium", getEstadoColor(equipo.estado))}>
                            {getEstadoLabel(equipo.estado)}
                        </Badge>
                        {vencimiento && (
                            <span className={cn(
                                "flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium",
                                vencimiento.bg,
                                vencimiento.color
                            )}>
                                <vencimiento.icon className="h-3 w-3" />
                                {vencimiento.label}
                            </span>
                        )}
                    </div>
                </div>

                {/* DETALLE EXPANDIDO */}
                {isExpanded && (
                    <div className="animate-in slide-in-from-top-2 space-y-3 border-t bg-muted/20 p-4 duration-200">
                        {/* Grid de info: modelo, tipo, etc. */}
                        <div className="grid grid-cols-2 gap-3">
                            <InfoItem label="Tipo" value={equipo.tipo_activo?.nombre || '-'} />
                            <InfoItem label="Fabricante" value={equipo.fabricante?.nombre || '-'} />
                            <InfoItem label="Modelo" value={equipo.modelo?.nombre || '-'} />
                            <InfoItem label="Color" value={equipo.color || '-'} />
                        </div>

                        {/* Códigos internos: van al fondo, en gris pequeño */}
                        <div className="space-y-1.5 rounded-lg border bg-background p-3">
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <Tag className="h-3 w-3" />
                                <span className="font-medium text-foreground">Códigos internos</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Etiqueta</p>
                                    <p className="font-mono text-foreground">{equipo.etiqueta}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">N° de Serie</p>
                                    <p className="font-mono text-foreground">{equipo.numero_serie || '-'}</p>
                                </div>
                            </div>
                        </div>

                        {/* Fechas de asignación */}
                        <div className="space-y-1.5 rounded-lg border bg-background p-3">
                            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                Asignado: <span className="font-medium text-foreground">{formatDate(fechaAsignacion)}</span>
                            </p>
                            {asignacion.fecha_devolucion_estimada && (
                                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <Clock className="h-3 w-3" />
                                    Devolución estimada: <span className="font-medium text-foreground">{formatDateShort(asignacion.fecha_devolucion_estimada)}</span>
                                </p>
                            )}
                            {asignacion.motivo_asignacion && (
                                <p className="text-xs italic text-muted-foreground/70">
                                    Motivo: {asignacion.motivo_asignacion}
                                </p>
                            )}
                        </div>

                        <Button asChild size="sm" className="w-full">
                            <Link href={`/dashboard/equipos/${equipo.etiqueta}`}>
                                Ver detalle completo
                                <ChevronRight className="ml-1.5 h-3.5 w-3.5" />
                            </Link>
                        </Button>
                    </div>
                )}

                {/* TOGGLE */}
                <div className="flex justify-center border-t bg-muted/10 pb-1 pt-0.5">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onToggle}
                        className="h-6 px-2 text-xs text-muted-foreground hover:text-foreground"
                    >
                        {isExpanded ? 'Ver menos' : 'Ver más'}
                        <ChevronRight className={cn(
                            "ml-1 h-3.5 w-3.5 transition-transform",
                            isExpanded && "rotate-90"
                        )} />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}

// Sub-componente helper
function InfoItem({ label, value }: { label: string; value: string }) {
    return (
        <div className="space-y-0.5">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
            <p className="truncate text-sm font-medium">{value}</p>
        </div>
    );
}