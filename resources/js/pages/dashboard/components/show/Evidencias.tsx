import { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import {
    Image as ImageIcon,
    Camera,
    Download,
    ChevronLeft,
    ChevronRight,
    ChevronRight as ChevronRightIcon,
    X,
    User,
    Calendar,
    FileText,
    Tag,
    RefreshCw,
    AlertTriangle,
    Info,
    Laptop,
    Aperture,
    RotateCcw,
    MoveHorizontal,
    Keyboard,
    Monitor,
    ScanLine,
    AlertCircle,
    Paperclip,
    PackageOpen,
    Undo2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Equipo } from '../../../types';

// ============================================================
//  Configuración de eventos
// ============================================================
const EVENTO_CONFIG: Record<
    string,
    { label: string; icon: React.ReactNode; headerClass: string; dotClass: string }
> = {
    REGISTRO_INICIAL: {
        label: 'Registro Inicial',
        icon: <Tag className="h-3.5 w-3.5" />,
        headerClass: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
        dotClass: 'bg-emerald-500',
    },
    ENTREGA: {
        label: 'Entrega',
        icon: <PackageOpen className="h-3.5 w-3.5" />,
        headerClass: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/30',
        dotClass: 'bg-blue-500',
    },
    DEVOLUCION: {
        label: 'Devolución',
        icon: <Undo2 className="h-3.5 w-3.5" />,
        headerClass: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30',
        dotClass: 'bg-amber-500',
    },
    MANTENIMIENTO: {
        label: 'Mantenimiento',
        icon: <RefreshCw className="h-3.5 w-3.5" />,
        headerClass: 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/30',
        dotClass: 'bg-purple-500',
    },
    BAJA: {
        label: 'Baja',
        icon: <AlertTriangle className="h-3.5 w-3.5" />,
        headerClass: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/30',
        dotClass: 'bg-red-500',
    },
    INSPECCION: {
        label: 'Inspección',
        icon: <Info className="h-3.5 w-3.5" />,
        headerClass: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/30',
        dotClass: 'bg-cyan-500',
    },
};

const getEventoConfig = (evento: string) =>
    EVENTO_CONFIG[evento] ?? {
        label: evento,
        icon: <FileText className="h-3.5 w-3.5" />,
        headerClass: 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/30',
        dotClass: 'bg-gray-500',
    };

// ============================================================
//  Configuración de categorías
// ============================================================
const CATEGORIA_CONFIG: Record<string, { label: string; icon: React.ReactNode }> = {
    FRONTAL: { label: 'Frontal', icon: <Aperture className="h-3 w-3" /> },
    TRASERA: { label: 'Trasera', icon: <RotateCcw className="h-3 w-3" /> },
    LATERAL: { label: 'Lateral', icon: <MoveHorizontal className="h-3 w-3" /> },
    TECLADO: { label: 'Teclado', icon: <Keyboard className="h-3 w-3" /> },
    PANTALLA: { label: 'Pantalla', icon: <Monitor className="h-3 w-3" /> },
    NUMERO_SERIE: { label: 'N° Serie', icon: <ScanLine className="h-3 w-3" /> },
    DEFECTO: { label: 'Defecto', icon: <AlertCircle className="h-3 w-3" /> },
    OTRO: { label: 'Otro', icon: <Paperclip className="h-3 w-3" /> },
};

const getCategoriaConfig = (cat: string) =>
    CATEGORIA_CONFIG[cat] ?? { label: cat, icon: <Paperclip className="h-3 w-3" /> };

// ============================================================
//  Constantes
// ============================================================
const EVENTOS_CON_ASIGNACION = ['ENTREGA', 'DEVOLUCION'];
const UPLOADS_URL = import.meta.env.VITE_UPLOADS_URL || '/uploads';

// ============================================================
//  Helpers
// ============================================================
const getImageUrl = (ruta: string | null | undefined): string => {
    if (!ruta) return '';
    if (ruta.startsWith('http') || ruta.startsWith('data:')) return ruta;
    return `${UPLOADS_URL}/${ruta}`;
};

const formatDateShort = (date: string | null | undefined): string => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('es-PE', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
};

const formatDateFull = (date: string | null | undefined): string => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('es-PE', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

const formatBytes = (bytes: number | null): string => {
    if (!bytes) return '-';
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
};

const getNombrePersona = (persona: any): string | null => {
    if (!persona) return null;
    if (persona.nombres && persona.apellidos) {
        return `${persona.nombres} ${persona.apellidos}`.trim();
    }
    return persona.nombre_completo || null;
};

// ============================================================
//  Tipos
// ============================================================
type ContextoEvidencia = 'equipo' | 'asignacion';

interface GrupoEvento {
    evento: string;
    contexto: ContextoEvidencia;
    fotos: any[];
    fechaMasAntigua: string | null;
    personaNombre: string | null;
}

interface ImagenSeleccionada {
    evento: string;
    contexto: ContextoEvidencia;
    personaNombre: string | null;
    fotos: any[];
    index: number;
}

interface EvidenciasProps {
    equipo: Equipo;
}

// ============================================================
//  Componente principal
// ============================================================
export default function Evidencias({ equipo }: EvidenciasProps) {
    const [tabActiva, setTabActiva] = useState<'TODOS' | 'EQUIPO' | 'ASIGNACIONES'>('TODOS');
    const [grupoAbierto, setGrupoAbierto] = useState<string | null>(null);
    const [imagenSeleccionada, setImagenSeleccionada] = useState<ImagenSeleccionada | null>(null);

    // ============================================================
    //  Recolectar TODAS las evidencias
    // ============================================================
    const todasLasEvidencias = useMemo(() => {
        const lista: any[] = [];

        // Evidencias directas del equipo
        if (equipo.evidencias && Array.isArray(equipo.evidencias)) {
            equipo.evidencias.forEach((ev: any) => {
                lista.push({
                    ...ev,
                    tipo_evento: ev.tipo_evento || ev.evento,
                    asignacion: ev.asignacion || null,
                });
            });
        }

        // Evidencias de cada asignación
        if (equipo.asignaciones && Array.isArray(equipo.asignaciones)) {
            (equipo.asignaciones as any[]).forEach((asig: any) => {
                if (asig.evidencias && Array.isArray(asig.evidencias)) {
                    asig.evidencias.forEach((ev: any) => {
                        lista.push({
                            ...ev,
                            tipo_evento: ev.tipo_evento || ev.evento,
                            asignacion: {
                                id: asig.id,
                                persona: asig.persona,
                                fecha_devolucion: asig.fecha_devolucion,
                            },
                        });
                    });
                }
            });
        }

        // Eliminar duplicados por id
        const map = new Map<number, any>();
        lista.forEach((ev) => {
            if (ev.id) map.set(ev.id, ev);
        });

        return Array.from(map.values());
    }, [equipo]);

    // ============================================================
    //  Agrupar por evento + contexto
    // ============================================================
    const grupos = useMemo<GrupoEvento[]>(() => {
        const map = new Map<string, GrupoEvento>();

        const agregar = (ev: any) => {
            const evento = ev.tipo_evento || 'OTRO';
            const esAsignacion = EVENTOS_CON_ASIGNACION.includes(evento);
            const contexto: ContextoEvidencia = esAsignacion ? 'asignacion' : 'equipo';

            if (!map.has(evento)) {
                map.set(evento, {
                    evento,
                    contexto,
                    fotos: [],
                    fechaMasAntigua: null,
                    personaNombre: null,
                });
            }

            const grupo = map.get(evento)!;
            grupo.fotos.push(ev);

            if (contexto === 'asignacion' && !grupo.personaNombre && ev.asignacion?.persona) {
                grupo.personaNombre = getNombrePersona(ev.asignacion.persona);
            }

            const fecha = ev.created_at || null;
            if (fecha) {
                if (!grupo.fechaMasAntigua || new Date(fecha) < new Date(grupo.fechaMasAntigua)) {
                    grupo.fechaMasAntigua = fecha;
                }
            }
        };

        todasLasEvidencias.forEach(agregar);

        return Array.from(map.values()).sort((a, b) => {
            const orden: Record<string, number> = {
                REGISTRO_INICIAL: 0,
                ENTREGA: 1,
                DEVOLUCION: 2,
            };
            return (orden[a.evento] ?? 99) - (orden[b.evento] ?? 99);
        });
    }, [todasLasEvidencias]);

    // ============================================================
    //  Filtros por tab
    // ============================================================
    const gruposFiltrados = useMemo(() => {
        if (tabActiva === 'TODOS') return grupos;
        if (tabActiva === 'EQUIPO') return grupos.filter((g) => g.contexto === 'equipo');
        return grupos.filter((g) => g.contexto === 'asignacion');
    }, [grupos, tabActiva]);

    const contadores = useMemo(
        () => ({
            equipo: grupos.filter((g) => g.contexto === 'equipo').length,
            asignacion: grupos.filter((g) => g.contexto === 'asignacion').length,
        }),
        [grupos]
    );

    // ============================================================
    //  Navegación del visor
    // ============================================================
    const abrirImagen = (grupo: GrupoEvento, foto: any) => {
        const index = grupo.fotos.findIndex((f) => f.id === foto.id);
        setImagenSeleccionada({
            evento: grupo.evento,
            contexto: grupo.contexto,
            personaNombre: grupo.personaNombre,
            fotos: grupo.fotos,
            index: Math.max(0, index),
        });
    };

    const navegar = (direccion: 'prev' | 'next') => {
        if (!imagenSeleccionada) return;
        const total = imagenSeleccionada.fotos.length;
        const nuevoIndex =
            direccion === 'next'
                ? (imagenSeleccionada.index + 1) % total
                : (imagenSeleccionada.index - 1 + total) % total;
        setImagenSeleccionada({ ...imagenSeleccionada, index: nuevoIndex });
    };

    // ============================================================
    //  Empty state
    // ============================================================
    if (todasLasEvidencias.length === 0) {
        return (
            <Card className="shadow-sm">
                <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                        <ImageIcon className="h-4 w-4 text-muted-foreground" />
                        Evidencias
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-10 text-muted-foreground">
                        <Camera className="h-12 w-12 mx-auto mb-3 opacity-40" />
                        <p className="text-sm font-medium">No hay evidencias registradas</p>
                        <p className="text-xs mt-1">Cuando se suban fotos aparecerán aquí</p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    // ============================================================
    //  Render
    // ============================================================
    return (
        <>
            <Card className="shadow-sm">
                <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                        <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                            <ImageIcon className="h-4 w-4 text-muted-foreground" />
                            Evidencias
                            <Badge variant="secondary" className="text-xs">
                                {todasLasEvidencias.length}
                            </Badge>
                        </CardTitle>
                    </div>

                    {/* Tabs */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                        <FilterPill
                            activo={tabActiva === 'TODOS'}
                            onClick={() => setTabActiva('TODOS')}
                        >
                            Todos ({grupos.length})
                        </FilterPill>
                        <FilterPill
                            activo={tabActiva === 'EQUIPO'}
                            onClick={() => setTabActiva('EQUIPO')}
                        >
                            <Laptop className="h-3 w-3 mr-1" />
                            Equipo ({contadores.equipo})
                        </FilterPill>
                        <FilterPill
                            activo={tabActiva === 'ASIGNACIONES'}
                            onClick={() => setTabActiva('ASIGNACIONES')}
                        >
                            <User className="h-3 w-3 mr-1" />
                            Asignaciones ({contadores.asignacion})
                        </FilterPill>
                    </div>
                </CardHeader>

                <CardContent className="pt-0">
                    {gruposFiltrados.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground text-sm">
                            No hay evidencias en esta categoría
                        </div>
                    ) : (
                        <div className="pt-2">
                            {gruposFiltrados.map((grupo, idx) => (
                                <TimelineGrupo
                                    key={grupo.evento}
                                    grupo={grupo}
                                    esUltimo={idx === gruposFiltrados.length - 1}
                                    abierto={grupoAbierto === grupo.evento}
                                    onToggle={() =>
                                        setGrupoAbierto(
                                            grupoAbierto === grupo.evento ? null : grupo.evento
                                        )
                                    }
                                    onVerFoto={(foto) => abrirImagen(grupo, foto)}
                                />
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {imagenSeleccionada && (
                <VisorImagen
                    data={imagenSeleccionada}
                    onClose={() => setImagenSeleccionada(null)}
                    onPrev={() => navegar('prev')}
                    onNext={() => navegar('next')}
                />
            )}
        </>
    );
}

// ============================================================
//  FilterPill
// ============================================================
function FilterPill({
    activo,
    onClick,
    children,
}: {
    activo: boolean;
    onClick: () => void;
    children: React.ReactNode;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={cn(
                'inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-all',
                activo
                    ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                    : 'border-border bg-background hover:border-primary/50 hover:bg-muted'
            )}
        >
            {children}
        </button>
    );
}

// ============================================================
//  TimelineGrupo — layout: dot + [icon, título, fecha] + [badge contexto, chevron]
// ============================================================
function TimelineGrupo({
    grupo,
    esUltimo,
    abierto,
    onToggle,
    onVerFoto,
}: {
    grupo: GrupoEvento;
    esUltimo: boolean;
    abierto: boolean;
    onToggle: () => void;
    onVerFoto: (foto: any) => void;
}) {
    const config = getEventoConfig(grupo.evento);
    const total = grupo.fotos.length;

    return (
        <div className="relative pl-8">
            {/* Línea vertical conectora (sutil) */}
            {!esUltimo && (
                <div className="absolute left-[11px] top-8 bottom-0 w-px bg-border/60" />
            )}

            {/* Dot */}
            <div
                className={cn(
                    'absolute left-0 top-3 h-[22px] w-[22px] rounded-full',
                    'flex items-center justify-center',
                    config.dotClass
                )}
            >
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </div>

            <div className="pb-3">
                {/* Header */}
                <button
                    type="button"
                    onClick={onToggle}
                    className="w-full flex items-center justify-between gap-3 text-left group rounded-md transition-colors hover:bg-muted/40 px-2 py-2 -ml-2"
                >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                        {/* Icono del evento */}
                        <span
                            className={cn(
                                'flex items-center justify-center h-9 w-9 rounded-lg border shrink-0',
                                config.headerClass
                            )}
                        >
                            {config.icon}
                        </span>

                        {/* Título + fecha */}
                        <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                                <h4 className="text-sm font-semibold text-foreground">
                                    {config.label}
                                </h4>
                                <span className="text-xs text-muted-foreground tabular-nums">
                                    · {total} foto{total !== 1 ? 's' : ''}
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                <span>{formatDateShort(grupo.fechaMasAntigua)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Badge contexto + chevron */}
                    <div className="flex items-center gap-2 shrink-0">
                        {grupo.contexto === 'equipo' ? (
                            <Badge
                                variant="outline"
                                className="text-[10px] h-6 px-2 gap-1.5 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-normal"
                            >
                                <Laptop className="h-3 w-3" />
                                Equipo
                            </Badge>
                        ) : (
                            <Badge
                                variant="outline"
                                className="text-[10px] h-6 px-2 gap-1.5 border-blue-300 dark:border-blue-800 text-blue-600 dark:text-blue-400 font-normal max-w-[200px]"
                                title={grupo.personaNombre || 'Asignación'}
                            >
                                <User className="h-3 w-3 shrink-0" />
                                <span className="truncate">
                                    {grupo.personaNombre || 'Asignación'}
                                </span>
                            </Badge>
                        )}
                        <ChevronRightIcon
                            className={cn(
                                'h-4 w-4 text-muted-foreground transition-transform',
                                abierto && 'rotate-90'
                            )}
                        />
                    </div>
                </button>

                {/* Grid de fotos */}
                {abierto && (
                    <div className="mt-2 ml-2 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 animate-in slide-in-from-top-1 duration-150">
                        {grupo.fotos.map((foto: any) => {
                            const catConfig = getCategoriaConfig(foto.categoria);
                            return (
                                <button
                                    key={foto.id}
                                    type="button"
                                    onClick={() => onVerFoto(foto)}
                                    className="group relative aspect-[16/9] rounded-lg overflow-hidden border bg-muted/30 hover:shadow-md transition-all"
                                >
                                    <img
                                        src={getImageUrl(foto.ruta_thumbnail || foto.ruta_archivo)}
                                        alt={`Evidencia ${foto.id}`}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        loading="lazy"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src =
                                                '/placeholder-image.png';
                                        }}
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                                    <div className="absolute top-1.5 right-1.5 bg-black/60 backdrop-blur-sm rounded-md px-1.5 py-0.5 flex items-center gap-1">
                                        {catConfig.icon}
                                        <span className="text-[9px] font-medium text-white">
                                            {catConfig.label}
                                        </span>
                                    </div>

                                    {foto.notas && (
                                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <p className="text-[10px] text-white/90 line-clamp-2">
                                                {foto.notas}
                                            </p>
                                        </div>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

// ============================================================
//  Visor de Imagen
// ============================================================
function VisorImagen({
    data,
    onClose,
    onPrev,
    onNext,
}: {
    data: ImagenSeleccionada;
    onClose: () => void;
    onPrev: () => void;
    onNext: () => void;
}) {
    const foto = data.fotos[data.index];
    if (!foto) return null;

    const catConfig = getCategoriaConfig(foto.categoria);
    const eventoConfig = getEventoConfig(data.evento);

    return (
        <Dialog open onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="max-w-5xl p-0 overflow-hidden bg-black border-none">
                <div className="relative">
                    <button
                        type="button"
                        onClick={onClose}
                        className="absolute top-3 right-3 z-10 text-white bg-black/60 hover:bg-black/80 rounded-full p-2 transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>

                    {data.fotos.length > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={onPrev}
                                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 text-white bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
                            >
                                <ChevronLeft className="h-6 w-6" />
                            </button>
                            <button
                                type="button"
                                onClick={onNext}
                                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 text-white bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
                            >
                                <ChevronRight className="h-6 w-6" />
                            </button>
                        </>
                    )}

                    <div className="flex items-center justify-center min-h-[300px] max-h-[75vh] bg-black">
                        <img
                            src={getImageUrl(foto.ruta_archivo)}
                            alt={`Evidencia ${data.index + 1}`}
                            className="max-w-full max-h-[75vh] object-contain"
                            onError={(e) => {
                                (e.target as HTMLImageElement).src = '/placeholder-image.png';
                            }}
                        />
                    </div>

                    <div className="bg-gradient-to-t from-black/95 to-black/70 p-4 text-white">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                            <div className="space-y-1.5 min-w-0 flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-sm font-medium tabular-nums">
                                        {data.index + 1} / {data.fotos.length}
                                    </span>
                                    <Badge className={cn('text-[10px] gap-1', eventoConfig.headerClass)}>
                                        {eventoConfig.icon}
                                        {eventoConfig.label}
                                    </Badge>
                                    <Badge
                                        variant="outline"
                                        className="text-[10px] gap-1 border-white/20 text-white/80"
                                    >
                                        {catConfig.icon}
                                        {catConfig.label}
                                    </Badge>
                                    {data.contexto === 'asignacion' && data.personaNombre && (
                                        <Badge
                                            variant="outline"
                                            className="text-[10px] gap-1 border-blue-300/40 text-blue-200"
                                        >
                                            <User className="h-2.5 w-2.5" />
                                            {data.personaNombre}
                                        </Badge>
                                    )}
                                </div>

                                <div className="flex items-center gap-3 text-[11px] text-white/60">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="h-3 w-3" />
                                        {formatDateFull(foto.created_at)}
                                    </span>
                                    {foto.tamano_bytes && (
                                        <span className="flex items-center gap-1">
                                            <FileText className="h-3 w-3" />
                                            {formatBytes(foto.tamano_bytes)}
                                        </span>
                                    )}
                                </div>

                                {foto.notas && (
                                    <p className="text-xs text-white/70 italic">
                                        {foto.notas}
                                    </p>
                                )}
                            </div>

                            <a
                                href={getImageUrl(foto.ruta_archivo)}
                                download={foto.nombre_original || undefined}
                                className="inline-flex items-center gap-1.5 text-xs bg-white/10 hover:bg-white/20 rounded-md px-3 py-2 transition-colors shrink-0"
                            >
                                <Download className="h-3.5 w-3.5" />
                                Descargar
                            </a>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}