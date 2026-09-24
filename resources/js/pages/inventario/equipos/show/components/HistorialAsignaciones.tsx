import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Calendar, Clock, ChevronRight, UserCheck, UserX } from 'lucide-react';
import { Equipo } from '../../types';

interface HistorialAsignacionesProps {
    equipo: Equipo;
}

const formatDate = (date: string | null) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('es-PE', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

const getNombreCompleto = (persona: any) => {
    if (!persona) return null;
    if (persona.nombre_completo) return persona.nombre_completo;
    if (persona.nombres || persona.apellidos) {
        return `${persona.nombres || ''} ${persona.apellidos || ''}`.trim() || null;
    }
    return null;
};

const getDuration = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return '< 1 día';
    if (diffDays === 1) return '1 día';
    return `${diffDays} días`;
};

export default function HistorialAsignaciones({ equipo }: HistorialAsignacionesProps) {
    const asignaciones: any[] = equipo.asignaciones || [];

    if (asignaciones.length === 0) {
        return null;
    }

    // Ordenar por fecha (más reciente primero)
    const sortedAsignaciones = [...asignaciones].sort((a, b) => {
        return new Date(b.fecha_asignacion).getTime() - new Date(a.fecha_asignacion).getTime();
    });

    const activas = sortedAsignaciones.filter(a => !a.fecha_devolucion);
    const devueltas = sortedAsignaciones.filter(a => a.fecha_devolucion);

    return (
        <Card className="overflow-hidden">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-base font-semibold">
                        <Users className="h-4 w-4" />
                        Historial de Asignaciones
                    </CardTitle>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                            Activa: {activas.length}
                        </span>
                        <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30"></span>
                            Devueltas: {devueltas.length}
                        </span>
                        <span className="font-medium text-foreground">
                            Total: {asignaciones.length}
                        </span>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="pt-0">
                <div className="relative">
                    {/* Línea de tiempo vertical */}
                    <div className="absolute left-3.5 top-2 bottom-2 w-px bg-border"></div>

                    <div className="space-y-0">
                        {sortedAsignaciones.map((asignacion: any, index: number) => {
                            const nombreCompleto = getNombreCompleto(asignacion.persona);
                            const personaEliminada = !asignacion.persona || asignacion.persona.deleted_at !== null;
                            const isActive = !asignacion.fecha_devolucion;
                            const isLast = index === sortedAsignaciones.length - 1;

                            return (
                                <div key={asignacion.id} className="relative pl-8 pb-3 last:pb-0">
                                    {/* Punto en la línea de tiempo */}
                                    <div className={`
                                        absolute left-0 top-1.5 w-3 h-3 rounded-full border-2 border-background
                                        ${isActive ? 'bg-primary' : 'bg-muted-foreground/30'}
                                        ${!isLast && 'shadow-[0_0_0_2px_rgba(34,57,122,0.08)]'}
                                    `}></div>

                                    <div className={`
                                        rounded-lg p-2.5 transition-all border border-transparent
                                        ${isActive
                                            ? 'border-l-4 border-l-primary bg-muted/30 hover:bg-muted/50'
                                            : 'hover:bg-muted/30'}
                                    `}>
                                        <div className="flex items-start justify-between gap-2">
                                            {/* Información principal */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-medium text-sm truncate">
                                                        {nombreCompleto || (
                                                            <span className="text-destructive text-xs">
                                                                {personaEliminada ? 'Persona eliminada' : 'No disponible'}
                                                            </span>
                                                        )}
                                                    </span>
                                                    {isActive && (
                                                        <Badge variant="default" className="text-[10px] px-1.5 py-0 h-4 bg-primary hover:bg-primary/90">
                                                            Activo
                                                        </Badge>
                                                    )}
                                                </div>

                                                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 text-xs text-muted-foreground">
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="h-3 w-3" />
                                                        {formatDate(asignacion.fecha_asignacion)}
                                                    </span>
                                                    {asignacion.fecha_devolucion && (
                                                        <>
                                                            <ChevronRight className="h-3 w-3" />
                                                            <span className="flex items-center gap-1">
                                                                <Clock className="h-3 w-3" />
                                                                {formatDate(asignacion.fecha_devolucion)}
                                                            </span>
                                                            <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4 text-muted-foreground border-border font-normal">
                                                                {getDuration(asignacion.fecha_asignacion, asignacion.fecha_devolucion)}
                                                            </Badge>
                                                        </>
                                                    )}
                                                </div>

                                                {asignacion.motivo_asignacion && (
                                                    <p className="text-[11px] text-muted-foreground/70 mt-0.5 italic truncate">
                                                        Motivo: {asignacion.motivo_asignacion}
                                                    </p>
                                                )}

                                                {asignacion.motivo_devolucion && (
                                                    <p className="text-[11px] text-muted-foreground/70 mt-0.5 italic truncate">
                                                        Devolución: {asignacion.motivo_devolucion}
                                                    </p>
                                                )}

                                                {asignacion.observaciones && (
                                                    <p className="text-[11px] text-muted-foreground/70 mt-0.5 italic truncate">
                                                        {asignacion.observaciones}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Indicador de estado compacto */}
                                            <div className="flex-shrink-0 mt-0.5">
                                                {isActive ? (
                                                    <UserCheck className="h-3.5 w-3.5 text-primary" />
                                                ) : (
                                                    <UserX className="h-3.5 w-3.5 text-muted-foreground/30" />
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}