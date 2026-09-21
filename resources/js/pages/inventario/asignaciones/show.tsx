// resources/js/pages/inventario/asignaciones/show.tsx
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Dialog,
    DialogContent,
} from '@/components/ui/dialog';
import {
    ArrowLeft,
    User,
    Image as ImageIcon,
    Mail,
    Package,
    Clock,
    RotateCcw,
    X,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { usePermissions } from '@/hooks/use-permissions';

// ============================================================
//  MAPA DE CATEGORÍAS (labels en español)
// ============================================================
const CATEGORIA_LABELS: Record<string, string> = {
    FRONTAL: 'Frontal',
    TRASERA: 'Trasera',
    LATERAL: 'Lateral',
    TECLADO: 'Teclado',
    PANTALLA: 'Pantalla',
    NUMERO_SERIE: 'N° Serie',
    DEFECTO: 'Defecto',
    OTRO: 'Otro',
};

// ============================================================
//  URL DE IMÁGENES
// ============================================================
const UPLOADS_URL = import.meta.env.VITE_UPLOADS_URL || '/uploads';
const getImageUrl = (ruta: string | null | undefined): string => {
    if (!ruta) return '';
    if (ruta.startsWith('http') || ruta.startsWith('data:')) return ruta;
    return `${UPLOADS_URL}/${ruta}`;
};

// ============================================================
//  TIPOS
// ============================================================
interface Props {
    asignacion: any;
}

// ============================================================
//  COMPONENTE
// ============================================================
export default function AsignacionShow({ asignacion }: Props) {
    const { can } = usePermissions();
    const [viewerIndex, setViewerIndex] = useState<number | null>(null);

    const evidencias = asignacion?.evidencias ?? [];
    const fotoActual = viewerIndex !== null ? evidencias[viewerIndex] : null;

    const irAnterior = () => {
        if (viewerIndex === null || viewerIndex <= 0) return;
        setViewerIndex(viewerIndex - 1);
    };

    const irSiguiente = () => {
        if (viewerIndex === null || viewerIndex >= evidencias.length - 1) return;
        setViewerIndex(viewerIndex + 1);
    };

    const formatDate = (date?: string | null) => {
        if (!date) return '—';
        const d = new Date(date);
        if (isNaN(d.getTime())) return '—';
        return d.toLocaleDateString('es-PE', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const estaDevuelta = !!asignacion?.fecha_devolucion;
    const esVigente = !estaDevuelta;

    const equipo = asignacion?.equipo;
    const persona = asignacion?.persona;

    const nombrePersona = persona
        ? `${persona.nombres || ''} ${persona.apellidos || ''}`.trim() || '—'
        : '—';

    const tipoActivoNombre =
        equipo?.tipo_activo?.nombre ??
        equipo?.tipoActivo?.nombre ??
        '—';

    return (
        <>
            <Head title={`Asignación - ${equipo?.etiqueta || '#'}`} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href={inventario.asignaciones.index()}>
                            <Button variant="ghost" size="icon" className="h-9 w-9">
                                <ArrowLeft className="h-5 w-5" />
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold">
                                Asignación #{asignacion?.id ?? '—'}
                            </h1>
                            <p className="text-muted-foreground">
                                {equipo?.etiqueta || 'Equipo eliminado'} · {tipoActivoNombre}
                            </p>
                        </div>
                        {esVigente ? (
                            <Badge variant="default" className="text-[10px] px-1.5 py-0 h-4">
                                VIGENTE
                            </Badge>
                        ) : (
                            <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">
                                DEVUELTO
                            </Badge>
                        )}
                    </div>

                    {esVigente && can('inventario.asignaciones.devolver') && asignacion?.id && (
                        <Link href={inventario.asignaciones.devolver.form(asignacion.id)}>
                            <Button variant="outline">
                                <RotateCcw className="mr-2 h-4 w-4" />
                                Devolver equipo
                            </Button>
                        </Link>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <Card className="shadow-sm">
                        <CardHeader className="pb-1.5">
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <Package className="h-4 w-4 text-muted-foreground" />
                                Equipo
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                            <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                                <Field label="Etiqueta">
                                    <span className="font-mono">{equipo?.etiqueta || '—'}</span>
                                </Field>
                                <Field label="Estado">
                                    <Badge variant="outline">{equipo?.estado || '—'}</Badge>
                                </Field>
                                <Field label="Tipo">{tipoActivoNombre}</Field>
                                <Field label="Fabricante">{equipo?.fabricante?.nombre || '—'}</Field>
                                <Field label="Modelo">{equipo?.modelo?.nombre || '—'}</Field>
                                <Field label="Serie">{equipo?.numero_serie || '—'}</Field>
                                <Field label="Empresa" className="col-span-2">
                                    {equipo?.empresa?.razon_social || equipo?.empresa?.nombre || '—'}
                                </Field>
                                <Field label="Sede" className="col-span-2">
                                    {equipo?.sede?.nombre || '—'}
                                </Field>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="shadow-sm">
                        <CardHeader className="pb-1.5">
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <User className="h-4 w-4 text-muted-foreground" />
                                Persona
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                            <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                                <Field label="Nombre" className="col-span-2">{nombrePersona}</Field>
                                <Field label="Documento" className="col-span-2">
                                    {persona?.numero_documento || '—'}
                                </Field>
                                <Field label="Correo" className="col-span-2">
                                    <span className="flex items-center gap-1">
                                        <Mail className="h-3 w-3 text-muted-foreground" />
                                        {persona?.correo || '—'}
                                    </span>
                                </Field>
                                <Field label="Cargo" className="col-span-2">
                                    {persona?.cargo?.nombre || '—'}
                                </Field>
                                <Field label="Empresa" className="col-span-2">
                                    {persona?.empresa?.razon_social || persona?.empresa?.nombre || '—'}
                                </Field>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card className="shadow-sm">
                    <CardHeader className="pb-1.5">
                        <CardTitle className="text-sm font-semibold flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            Detalles de la Asignación
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                            <Field label="Fecha de asignación">
                                {formatDate(asignacion?.fecha_asignacion)}
                            </Field>
                            {asignacion?.fecha_devolucion_estimada && (
                                <Field label="Devolución estimada">
                                    {formatDate(asignacion.fecha_devolucion_estimada)}
                                </Field>
                            )}
                            {estaDevuelta && (
                                <Field label="Fecha de devolución">
                                    {formatDate(asignacion.fecha_devolucion)}
                                </Field>
                            )}
                            <Field label="Tipo de asignación">{asignacion?.tipo_asignacion || '—'}</Field>
                            <Field label="Motivo">{asignacion?.motivo_asignacion || '—'}</Field>
                            {estaDevuelta && (
                                <Field label="Motivo devolución" className="col-span-2">
                                    {asignacion?.motivo_devolucion || '—'}
                                </Field>
                            )}
                            {asignacion?.precio_reposicion > 0 && (
                                <Field label="Valor de penalidad" className="col-span-2">
                                    {asignacion.moneda_reposicion === 'USD' ? '$' : 'S/'}{' '}
                                    {asignacion.precio_reposicion}
                                </Field>
                            )}
                            <Field label="Observaciones" className="col-span-2">
                                {asignacion?.observaciones || '—'}
                            </Field>
                            <Field label="Creado por" className="col-span-2">
                                {asignacion?.creador?.name || 'Sistema'}
                            </Field>
                        </div>
                    </CardContent>
                </Card>

                {/* ============================================ */}
                {/*  EVIDENCIAS CON GRID + VISOR INTEGRADO      */}
                {/* ============================================ */}
                {evidencias.length > 0 && (
                    <Card className="shadow-sm">
                        <CardHeader className="pb-1.5">
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <ImageIcon className="h-4 w-4 text-muted-foreground" />
                                Evidencias
                                <Badge variant="secondary" className="ml-2">
                                    {evidencias.length}
                                </Badge>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                                {evidencias.map((ev: any, idx: number) => (
                                    <button
                                        key={ev.id}
                                        type="button"
                                        onClick={() => setViewerIndex(idx)}
                                        className="group relative aspect-square w-full overflow-hidden rounded-lg border bg-muted/30 hover:shadow-md transition-shadow cursor-pointer"
                                    >
                                        <img
                                            src={getImageUrl(ev.ruta_archivo)}
                                            alt={ev.nombre_original}
                                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform"
                                            loading="lazy"
                                        />
                                        <span className="absolute top-1.5 left-1.5 bg-black/70 text-white text-[10px] font-medium px-1.5 py-0.5 rounded">
                                            {CATEGORIA_LABELS[ev.categoria] ?? ev.categoria ?? 'OTRO'}
                                        </span>
                                        {ev.notas && (
                                            <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-[10px] px-2 py-1 truncate opacity-0 group-hover:opacity-100 transition-opacity">
                                                {ev.notas}
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>

            {/* ============================================ */}
            {/*  VISOR DE EVIDENCIAS (modal integrado)      */}
            {/* ============================================ */}
            <Dialog
    open={!!fotoActual}
    onOpenChange={(open) => !open && setViewerIndex(null)}
>
    <DialogContent showCloseButton={false} className="max-w-4xl w-full p-0 overflow-hidden bg-black border-none">
        {fotoActual && (
            <div className="relative flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/80">
                    <div className="flex items-center gap-3 min-w-0">
                        <Badge className="bg-white/10 text-white border-white/20">
                            {CATEGORIA_LABELS[fotoActual.categoria] ??
                                fotoActual.categoria}
                        </Badge>
                        <span className="text-sm text-white/80 truncate">
                            {fotoActual.nombre_original}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-white hover:bg-white/10"
                            onClick={irAnterior}
                            disabled={viewerIndex === 0}
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <span className="text-xs text-white/60 tabular-nums">
                            {(viewerIndex ?? 0) + 1} / {evidencias.length}
                        </span>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-white hover:bg-white/10"
                            onClick={irSiguiente}
                            disabled={viewerIndex === evidencias.length - 1}
                        >
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-white hover:bg-white/10"
                            onClick={() => setViewerIndex(null)}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                {/* Imagen */}
                <div
                    className="relative flex items-center justify-center bg-black"
                    style={{ maxHeight: '70vh' }}
                >
                    <img
                        src={getImageUrl(fotoActual.ruta_archivo)}
                        alt={fotoActual.nombre_original}
                        className="max-h-[70vh] max-w-full object-contain"
                    />
                </div>

                {/* ============================================== */}
                {/*  OBSERVACIÓN / NOTA — SIEMPRE VISIBLE        */}
                {/* ============================================== */}
                <div className="px-4 py-3 border-t border-white/10 bg-black/80 space-y-3">
                    <div>
                        <p className="text-[10px] text-white/50 uppercase tracking-wider mb-1">
                            Observación
                        </p>
                        <p className="text-sm text-white leading-relaxed">
                            {fotoActual.notas?.trim() || (
                                <span className="italic text-white/40">
                                    Sin observación registrada
                                </span>
                            )}
                        </p>
                    </div>

                    {/* Info adicional opcional */}
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 pt-2 border-t border-white/10 text-xs">
                        <div>
                            <span className="text-white/40">Categoría:</span>{' '}
                            <span className="text-white/80">
                                {CATEGORIA_LABELS[fotoActual.categoria] ??
                                    fotoActual.categoria}
                            </span>
                        </div>
                        <div>
                            <span className="text-white/40">Evento:</span>{' '}
                            <span className="text-white/80">
                                {fotoActual.tipo_evento || '—'}
                            </span>
                        </div>
                        {fotoActual.created_at && (
                            <div className="col-span-2">
                                <span className="text-white/40">Subida:</span>{' '}
                                <span className="text-white/80">
                                    {new Date(fotoActual.created_at).toLocaleString('es-PE')}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        )}
    </DialogContent>
</Dialog>
        </>
    );
}

// ============================================================
//  SUB-COMPONENTE
// ============================================================
function Field({
    label,
    children,
    className,
}: {
    label: string;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div className={`flex flex-col py-0.5 ${className || ''}`}>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                {label}
            </span>
            <span className="text-sm font-medium">{children}</span>
        </div>
    );
}

AsignacionShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Asignaciones', href: inventario.asignaciones.index() },
        { title: 'Detalle', href: '#' },
    ],
};