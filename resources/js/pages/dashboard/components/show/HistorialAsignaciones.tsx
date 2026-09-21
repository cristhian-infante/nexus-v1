// resources/js/pages/dashboard/components/show/HistorialAsignaciones.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Calendar, Clock, ChevronRight, UserCheck, UserX, UserPlus, UserMinus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Equipo, Asignacion } from '../../types';
import { formatDate, formatDuration } from '../../helpers';

interface HistorialAsignacionesProps {
    equipo: Equipo;
    usuarioActual: {
        id: number;
        nombres: string;
        apellidos: string;
        nombre_completo: string;
    } | null;
}

const getNombreCompleto = (persona: any) => {
    if (!persona) return null;
    if (persona.nombre_completo) return persona.nombre_completo;
    if (persona.nombres || persona.apellidos) {
        return `${persona.nombres || ''} ${persona.apellidos || ''}`.trim() || null;
    }
    return null;
};

const getNombreUsuario = (usuario: any) => {
    if (!usuario) return 'Sistema';
    return usuario.name || usuario.nombre_completo || 'Sistema';
};

export function HistorialAsignaciones({ equipo, usuarioActual }: HistorialAsignacionesProps) {
    const asignaciones = equipo.asignaciones || [];

    if (asignaciones.length === 0) {
        return null;
    }

    // ✅ Usar fecha_asignacion para ordenar
    const sortedAsignaciones = [...asignaciones].sort((a, b) => {
        return new Date(b.fecha_asignacion || b.created_at).getTime() - 
               new Date(a.fecha_asignacion || a.created_at).getTime();
    });

    // ✅ Usar fecha_devolucion para determinar si está activa
    const activas = sortedAsignaciones.filter(a => !a.fecha_devolucion);
    const devueltas = sortedAsignaciones.filter(a => a.fecha_devolucion);

    return (
        <Card className="shadow-sm">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                        <Users className="h-4 w-4 text-muted-foreground" />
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
                    <div className="absolute left-3.5 top-2 bottom-2 w-px bg-border"></div>

                    <div className="space-y-0">
                        {sortedAsignaciones.map((asignacion: Asignacion, index: number) => {
                            const nombreCompleto = getNombreCompleto(asignacion.persona);
                            const isActive = !asignacion.fecha_devolucion;
                            const isLast = index === sortedAsignaciones.length - 1;

                            const esUsuarioActual = usuarioActual &&
                                asignacion.persona &&
                                asignacion.persona.id === usuarioActual.id;

                            let displayName = nombreCompleto || 'Persona eliminada';
                            if (esUsuarioActual) {
                                displayName = displayName;
                            }

                            const asignadoPor = getNombreUsuario(asignacion.creador);
                            const recibidoPor = asignacion.fecha_devolucion ? getNombreUsuario(asignacion.actualizador) : null;

                            const fechaAsignacion = asignacion.fecha_asignacion || asignacion.created_at;

                            return (
                                <div key={asignacion.id} className="relative pl-8 pb-3 last:pb-0">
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
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-medium text-sm truncate">
                                                        {displayName}
                                                    </span>
                                                    {isActive && (
                                                        <Badge variant="default" className="text-[10px] px-1.5 py-0 h-4 bg-primary hover:bg-primary/90">
                                                            Activo
                                                        </Badge>
                                                    )}
                                                    {esUsuarioActual && (
                                                        <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4 text-primary border-primary/30">
                                                            Tú
                                                        </Badge>
                                                    )}
                                                </div>

                                                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 text-xs text-muted-foreground">
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="h-3 w-3" />
                                                        {formatDate(fechaAsignacion)}
                                                    </span>
                                                    {asignacion.fecha_devolucion && (
                                                        <>
                                                            <ChevronRight className="h-3 w-3" />
                                                            <span className="flex items-center gap-1">
                                                                <Clock className="h-3 w-3" />
                                                                {formatDate(asignacion.fecha_devolucion)}
                                                            </span>
                                                            <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4 text-muted-foreground border-border font-normal">
                                                                {formatDuration(fechaAsignacion, asignacion.fecha_devolucion)}
                                                            </Badge>
                                                        </>
                                                    )}
                                                </div>

                                                <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-1 text-xs">
                                                    <span className="flex items-center gap-1 text-muted-foreground">
                                                        <UserPlus className="h-3 w-3" />
                                                        Asignó: <span className="font-medium text-foreground">{asignadoPor}</span>
                                                    </span>
                                                    {recibidoPor && (
                                                        <span className="flex items-center gap-1 text-muted-foreground">
                                                            <UserMinus className="h-3 w-3" />
                                                            Recibió: <span className="font-medium text-foreground">{recibidoPor}</span>
                                                        </span>
                                                    )}
                                                </div>

                                                {asignacion.motivo_asignacion && (
                                                    <p className="text-[11px] text-muted-foreground/70 mt-0.5 italic truncate">
                                                        {asignacion.motivo_asignacion}
                                                    </p>
                                                )}
                                            </div>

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