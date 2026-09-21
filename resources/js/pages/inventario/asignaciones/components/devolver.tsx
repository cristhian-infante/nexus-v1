// resources/js/pages/inventario/asignaciones/devolver.tsx
import { Head, useForm, router } from '@inertiajs/react';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Undo2, User, Package, Camera, Upload, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { toast } from 'sonner';
import { Asignacion } from '../types';
import { cn } from '@/lib/utils';

interface DevolverProps {
    asignacion: Asignacion;
}

export default function DevolverAsignacion({ asignacion }: DevolverProps) {
    const [fotos, setFotos] = useState<File[]>([]);
    const [previews, setPreviews] = useState<string[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const { data, setData, post, processing, errors } = useForm({
        motivo: '',
        notas: '',
        fecha_devolucion: new Date().toISOString().split('T')[0],
        evidencias: [] as File[],
        firma: '',
    });

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        const nuevasFotos = [...fotos, ...files].slice(0, 10);
        setFotos(nuevasFotos);
        setPreviews(nuevasFotos.map(file => URL.createObjectURL(file)));
        setData('evidencias', nuevasFotos);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const removeFile = (index: number) => {
        setFotos(fotos.filter((_, i) => i !== index));
        setPreviews(previews.filter((_, i) => i !== index));
        setData('evidencias', fotos.filter((_, i) => i !== index));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsUploading(true);

        const formData = new FormData();
        formData.append('motivo', data.motivo);
        formData.append('notas', data.notas);
        formData.append('fecha_devolucion', data.fecha_devolucion);

        // Agregar fotos
        fotos.forEach(file => {
            formData.append('evidencias[]', file);
        });

        // Si tienes firma
        if (data.firma) {
            formData.append('firma', data.firma);
        }

        router.post(inventario.asignaciones.devolver.store(asignacion.id).url, formData, {
            preserveScroll: true,
            onSuccess: () => {
                setIsUploading(false);
            },
            onError: (errors) => {
                setIsUploading(false);
            },
        });
    };

    const nombreCompleto = asignacion.persona
        ? `${asignacion.persona.apellidos} ${asignacion.persona.nombres}`
        : 'Persona no disponible';

    return (
        <>
            <Head title="Devolver Equipo" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => router.visit(inventario.asignaciones.index())}
                        className="h-9 w-9 p-0"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold">Registrar Devolución</h1>
                        <p className="text-muted-foreground">
                            Registra la devolución del equipo {asignacion.equipo?.etiqueta}
                        </p>
                    </div>
                </div>

                {/* Información de la asignación */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="shadow-sm">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <Package className="h-4 w-4 text-muted-foreground" />
                                Equipo
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="font-medium">{asignacion.equipo?.etiqueta}</p>
                            <p className="text-sm text-muted-foreground">
                                {asignacion.equipo?.tipo_activo?.nombre} - {asignacion.equipo?.fabricante?.nombre}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                                Estado actual: <span className="font-medium text-amber-600">VIGENTE</span>
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="shadow-sm">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <User className="h-4 w-4 text-muted-foreground" />
                                Persona
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="font-medium">{nombreCompleto}</p>
                            <p className="text-sm text-muted-foreground">
                                DNI: {asignacion.persona?.numero_documento || 'N/A'}
                            </p>
                            {asignacion.persona?.cargo && (
                                <p className="text-sm text-muted-foreground">
                                    Cargo: {asignacion.persona.cargo.nombre}
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Formulario de devolución */}
                <Card className="shadow-sm">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base font-semibold flex items-center gap-2">
                            <Undo2 className="h-4 w-4 text-muted-foreground" />
                            Datos de la Devolución
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Fecha de devolución */}
                            <div className="space-y-1.5">
                                <Label htmlFor="fecha_devolucion" className="text-sm font-medium">
                                    Fecha de Devolución
                                </Label>
                                <Input
                                    id="fecha_devolucion"
                                    type="datetime-local"
                                    value={data.fecha_devolucion}
                                    onChange={(e) => setData('fecha_devolucion', e.target.value)}
                                    className="h-10"
                                    disabled={processing || isUploading}
                                />
                                {errors.fecha_devolucion && (
                                    <p className="text-xs text-red-500">{errors.fecha_devolucion}</p>
                                )}
                            </div>

                            {/* Motivo */}
                            <div className="space-y-1.5">
                                <Label htmlFor="motivo" className="text-sm font-medium">
                                    Motivo de Devolución
                                </Label>
                                <Select
                                    value={data.motivo}
                                    onValueChange={(value) => setData('motivo', value)}
                                    disabled={processing || isUploading}
                                >
                                    <SelectTrigger className="h-10">
                                        <SelectValue placeholder="Seleccione un motivo" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Cese de funciones">Cese de funciones</SelectItem>
                                        <SelectItem value="Cambio de equipo">Cambio de equipo</SelectItem>
                                        <SelectItem value="Fin de contrato">Fin de contrato</SelectItem>
                                        <SelectItem value="Equipo en mantenimiento">Equipo en mantenimiento</SelectItem>
                                        <SelectItem value="Devolución de equipo">Devolución de equipo</SelectItem>
                                        <SelectItem value="Otro">Otro</SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.motivo && (
                                    <p className="text-xs text-red-500">{errors.motivo}</p>
                                )}
                            </div>

                            {/* Notas */}
                            <div className="space-y-1.5">
                                <Label htmlFor="notas" className="text-sm font-medium">
                                    Notas (opcional)
                                </Label>
                                <Textarea
                                    id="notas"
                                    value={data.notas}
                                    onChange={(e) => setData('notas', e.target.value)}
                                    placeholder="Observaciones adicionales sobre la devolución..."
                                    className="min-h-[100px]"
                                    disabled={processing || isUploading}
                                />
                                {errors.notas && (
                                    <p className="text-xs text-red-500">{errors.notas}</p>
                                )}
                            </div>

                            {/* Evidencias */}
                            <div className="space-y-1.5">
                                <Label className="text-sm font-medium">
                                    Evidencias (opcional)
                                </Label>
                                <div
                                    className={cn(
                                        "border-2 border-dashed rounded-lg p-4 text-center transition-colors cursor-pointer",
                                        fotos.length > 0 ? "border-primary/50 bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50"
                                    )}
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleFileSelect}
                                        disabled={processing || isUploading}
                                    />

                                    {fotos.length === 0 ? (
                                        <>
                                            <Upload className="h-8 w-8 mx-auto text-muted-foreground/50 mb-2" />
                                            <p className="text-sm text-muted-foreground">Arrastra o haz clic para subir fotos</p>
                                            <p className="text-xs text-muted-foreground/50 mt-1">JPG, PNG, WEBP · Máx 10MB · Máx 10 fotos</p>
                                        </>
                                    ) : (
                                        <p className="text-sm font-medium">{fotos.length} foto{fotos.length !== 1 ? 's' : ''} seleccionada{fotos.length !== 1 ? 's' : ''}</p>
                                    )}
                                </div>

                                {previews.length > 0 && (
                                    <div className="grid grid-cols-4 gap-2 mt-2">
                                        {previews.map((preview, index) => (
                                            <div key={index} className="relative group aspect-square">
                                                <img src={preview} alt="Preview" className="w-full h-full object-cover rounded-lg border" />
                                                <button
                                                    type="button"
                                                    onClick={() => removeFile(index)}
                                                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                                    disabled={processing || isUploading}
                                                >
                                                    <X className="h-4 w-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {errors.evidencias && (
                                    <p className="text-xs text-red-500">{errors.evidencias}</p>
                                )}
                            </div>

                            {/* Botones */}
                            <div className="flex justify-end gap-2 pt-2 border-t">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => router.visit(inventario.asignaciones.index())}
                                    disabled={processing || isUploading}
                                >
                                    Cancelar
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={processing || isUploading}
                                    className="bg-amber-600 hover:bg-amber-700"
                                >
                                    {processing || isUploading ? (
                                        <>
                                            <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                            Registrando...
                                        </>
                                    ) : (
                                        <>
                                            <Undo2 className="mr-2 h-4 w-4" />
                                            Registrar Devolución
                                        </>
                                    )}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </>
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