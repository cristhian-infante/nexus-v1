// resources/js/pages/inventario/asignaciones/devolver.tsx
import { Head, Link, router } from '@inertiajs/react';
import { useState, useRef } from 'react';
import { toast } from 'sonner';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    ArrowLeft,
    RotateCcw,
    User,
    Package,
    Upload,
    X,
    Loader2,
    Mail,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ============================================================
//  CONSTANTES
// ============================================================
const MAX_FOTOS = 16;
const MAX_TAMANO_MB = 8;

const CATEGORIAS = [
    'FRONTAL',
    'TRASERA',
    'LATERAL',
    'TECLADO',
    'PANTALLA',
    'NUMERO_SERIE',
    'DEFECTO',
    'OTRO',
] as const;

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

const MOTIVOS_DEVOLUCION = [
    'Cese de funciones',
    'Cambio de equipo',
    'Fin de contrato',
    'Equipo en mantenimiento',
    'Devolución de equipo',
    'Otro',
];

// ============================================================
//  TIPOS
// ============================================================
interface EvidenciaArchivo {
    id: string;
    file: File;
    preview: string;
    categoria: string;
    nota: string;
}

interface Props {
    asignacion: any;
}

// ============================================================
//  COMPONENTE
// ============================================================
export default function DevolverAsignacion({ asignacion }: Props) {
    const [motivo, setMotivo] = useState('');
    const [notas, setNotas] = useState('');
    const [fechaDevolucion, setFechaDevolucion] = useState(
        new Date().toISOString().slice(0, 16) // yyyy-MM-ddTHH:mm
    );
    const [estadoFisico, setEstadoFisico] = useState('');
    const [evidencias, setEvidencias] = useState<EvidenciaArchivo[]>([]);
    const [loading, setLoading] = useState(false);
    const [dragActive, setDragActive] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const equipo = asignacion?.equipo;
    const persona = asignacion?.persona;

    const nombrePersona = persona
        ? `${persona.nombres || ''} ${persona.apellidos || ''}`.trim() || '—'
        : '—';

    // ========================================================
    //  MANEJO DE EVIDENCIAS
    // ========================================================
    const agregarEvidencias = (files: FileList | File[] | null) => {
        if (!files) return;

        const lista = Array.from(files);
        const espacio = MAX_FOTOS - evidencias.length;

        if (espacio <= 0) {
            toast.error(`Máximo ${MAX_FOTOS} fotos`);
            return;
        }

        const validos: EvidenciaArchivo[] = [];

        for (const file of lista) {
            if (validos.length >= espacio) {
                toast.warning(`Solo se agregaron ${espacio} foto(s)`);
                break;
            }
            if (!file.type.startsWith('image/')) {
                toast.error(`${file.name} no es una imagen`);
                continue;
            }
            if (file.size > MAX_TAMANO_MB * 1024 * 1024) {
                toast.error(`${file.name} supera ${MAX_TAMANO_MB} MB`);
                continue;
            }

            validos.push({
                id: crypto.randomUUID(),
                file,
                preview: URL.createObjectURL(file),
                categoria: 'OTRO',
                nota: '',
            });
        }

        if (validos.length > 0) {
            setEvidencias((prev) => [...prev, ...validos]);
            toast.success(`${validos.length} foto(s) agregada(s)`);
        }
    };

    const quitarEvidencia = (id: string) => {
        setEvidencias((prev) => {
            const obj = prev.find((e) => e.id === id);
            if (obj) URL.revokeObjectURL(obj.preview);
            return prev.filter((e) => e.id !== id);
        });
    };

    const cambiarCategoria = (id: string, categoria: string) => {
        setEvidencias((prev) =>
            prev.map((e) => (e.id === id ? { ...e, categoria } : e))
        );
    };

    const cambiarNota = (id: string, nota: string) => {
        setEvidencias((prev) =>
            prev.map((e) => (e.id === id ? { ...e, nota } : e))
        );
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDragActive(false);
        agregarEvidencias(e.dataTransfer.files);
    };

    // ========================================================
    //  SUBMIT
    // ========================================================
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!motivo) {
            toast.error('Selecciona un motivo de devolución');
            return;
        }

        setLoading(true);

        const formData = new FormData();
        formData.append('motivo_devolucion', motivo);
        formData.append('notas', notas || '');
        formData.append(
            'fecha_devolucion',
            new Date(fechaDevolucion).toISOString().slice(0, 19).replace('T', ' ')
        );
        if (estadoFisico) {
            formData.append('estado_fisico', estadoFisico);
        }

        // Evidencias con categoría + nota
        evidencias.forEach((ev, i) => {
            formData.append(`evidencias[${i}]`, ev.file);
            formData.append(`evidencias_categorias[${i}]`, ev.categoria || 'OTRO');
            formData.append(`evidencias_notas[${i}]`, ev.nota || '');
        });

        router.post(
            `/inventario/asignaciones/${asignacion.id}/devolver`,
            formData,
            {
                preserveScroll: true,
                forceFormData: true,
                onSuccess: () => {
                    //toast.success('Equipo devuelto correctamente');
                },
                onError: (errs) => {
                    const primerError = Object.values(errs)[0];
                    toast.error(
                        typeof primerError === 'string'
                            ? primerError
                            : 'Error al registrar la devolución'
                    );
                },
                onFinish: () => setLoading(false),
            }
        );
    };

    return (
        <>
            <Head
                title={`Devolver - ${equipo?.etiqueta || '#'}`}
            />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Link href={inventario.asignaciones.show(asignacion.id)}>
                        <Button variant="ghost" size="icon" className="h-9 w-9">
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold">
                            Registrar Devolución
                        </h1>
                        <p className="text-muted-foreground">
                            {equipo?.etiqueta || 'Equipo'} · {nombrePersona}
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Info equipo y persona */}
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
                                        <span className="font-mono">
                                            {equipo?.etiqueta || '—'}
                                        </span>
                                    </Field>
                                    <Field label="Estado">
                                        <Badge variant="outline">
                                            {equipo?.estado || '—'}
                                        </Badge>
                                    </Field>
                                    <Field label="Fabricante">
                                        {equipo?.fabricante?.nombre || '—'}
                                    </Field>
                                    <Field label="Modelo">
                                        {equipo?.modelo?.nombre || '—'}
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
                                    <Field label="Nombre" className="col-span-2">
                                        {nombrePersona}
                                    </Field>
                                    <Field label="Documento">
                                        {persona?.numero_documento || '—'}
                                    </Field>
                                    <Field label="Correo">
                                        <span className="flex items-center gap-1 truncate">
                                            <Mail className="h-3 w-3 text-muted-foreground" />
                                            {persona?.correo || '—'}
                                        </span>
                                    </Field>
                                    <Field label="Cargo" className="col-span-2">
                                        {persona?.cargo?.nombre || '—'}
                                    </Field>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Datos de la devolución */}
                    <Card className="shadow-sm">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-base font-semibold flex items-center gap-2">
                                <RotateCcw className="h-4 w-4 text-muted-foreground" />
                                Datos de la Devolución
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-1.5">
                                    <Label className="text-sm font-medium">
                                        Fecha de devolución
                                    </Label>
                                    <Input
                                        type="datetime-local"
                                        value={fechaDevolucion}
                                        onChange={(e) =>
                                            setFechaDevolucion(e.target.value)
                                        }
                                        disabled={loading}
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-sm font-medium required">
                                        Motivo de devolución
                                    </Label>
                                    <Select
                                        value={motivo}
                                        onValueChange={setMotivo}
                                        disabled={loading}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona un motivo" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {MOTIVOS_DEVOLUCION.map((m) => (
                                                <SelectItem key={m} value={m}>
                                                    {m}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-sm font-medium">
                                        Estado físico del equipo
                                    </Label>
                                    <Select
                                        value={estadoFisico}
                                        onValueChange={setEstadoFisico}
                                        disabled={loading}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona un estado" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="BUENO">Bueno</SelectItem>
                                            <SelectItem value="REGULAR">Regular</SelectItem>
                                            <SelectItem value="DAÑADO">Dañado</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label className="text-sm font-medium">
                                    Observaciones
                                </Label>
                                <Textarea
                                    value={notas}
                                    onChange={(e) => setNotas(e.target.value)}
                                    placeholder="Estado del equipo, accesorios devueltos, detalles adicionales..."
                                    rows={3}
                                    disabled={loading}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Evidencias */}
                    <Card className="shadow-sm">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-base font-semibold flex items-center gap-2">
                                <Upload className="h-4 w-4 text-muted-foreground" />
                                Evidencias
                                <span className="text-xs text-muted-foreground font-normal">
                                    ({evidencias.length}/{MAX_FOTOS})
                                </span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                multiple
                                hidden
                                onChange={(e) => {
                                    agregarEvidencias(e.target.files);
                                    e.target.value = '';
                                }}
                            />

                            {evidencias.length < MAX_FOTOS && (
                                <div
                                    onClick={() => fileInputRef.current?.click()}
                                    onDragOver={(e) => {
                                        e.preventDefault();
                                        setDragActive(true);
                                    }}
                                    onDragLeave={() => setDragActive(false)}
                                    onDrop={handleDrop}
                                    className={cn(
                                        'w-full flex items-center justify-center gap-3 rounded-lg border-2 border-dashed py-4 cursor-pointer transition-all',
                                        dragActive
                                            ? 'border-primary bg-primary/5 text-primary'
                                            : 'hover:border-muted-foreground/50 hover:bg-muted/30 text-muted-foreground'
                                    )}
                                >
                                    <Upload className="h-5 w-5" />
                                    <span className="text-sm">
                                        Arrastra imágenes o haz clic para subir
                                    </span>
                                    <span className="text-xs opacity-60">
                                        ({MAX_FOTOS - evidencias.length} restantes ·{' '}
                                        {MAX_TAMANO_MB}MB máx.)
                                    </span>
                                </div>
                            )}

                            {evidencias.length > 0 && (
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                    {evidencias.map((ev) => (
                                        <div
                                            key={ev.id}
                                            className="relative rounded-lg border overflow-hidden bg-muted/30 group"
                                        >
                                            <div className="aspect-square relative">
                                                <img
                                                    src={ev.preview}
                                                    alt=""
                                                    className="absolute inset-0 w-full h-full object-cover"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        quitarEvidencia(ev.id)
                                                    }
                                                    className="absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-red-500/90 text-white hover:bg-red-600 transition-colors"
                                                >
                                                    <X className="h-3.5 w-3.5" />
                                                </button>
                                            </div>
                                            <div className="p-2 space-y-1.5 bg-background">
                                                <select
                                                    value={ev.categoria}
                                                    onChange={(e) =>
                                                        cambiarCategoria(
                                                            ev.id,
                                                            e.target.value
                                                        )
                                                    }
                                                    className="w-full text-xs rounded border bg-background px-2 py-1 focus:outline-none focus:ring-1 focus:ring-ring"
                                                >
                                                    {CATEGORIAS.map((cat) => (
                                                        <option
                                                            key={cat}
                                                            value={cat}
                                                        >
                                                            {CATEGORIA_LABELS[cat]}
                                                        </option>
                                                    ))}
                                                </select>
                                                <input
                                                    type="text"
                                                    value={ev.nota}
                                                    onChange={(e) =>
                                                        cambiarNota(
                                                            ev.id,
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Nota..."
                                                    className="w-full text-xs rounded border bg-background px-2 py-1 focus:outline-none focus:ring-1 focus:ring-ring"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Botones */}
                    <div className="flex justify-end gap-2 sticky bottom-0 bg-background py-3 border-t">
                        <Link href={inventario.asignaciones.show(asignacion.id)}>
                            <Button
                                type="button"
                                variant="outline"
                                disabled={loading}
                            >
                                Cancelar
                            </Button>
                        </Link>
                        <Button
                            type="submit"
                            disabled={loading || !motivo}
                            className="bg-amber-600 hover:bg-amber-700"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Registrando...
                                </>
                            ) : (
                                <>
                                    <RotateCcw className="mr-2 h-4 w-4" />
                                    Registrar devolución
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </div>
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

DevolverAsignacion.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Asignaciones', href: inventario.asignaciones.index() },
        { title: 'Devolver Equipo', href: '#' },
    ],
};