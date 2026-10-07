// resources/js/pages/inventario/modelos/components/ModeloFormDialog.tsx
import { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SearchableSelect } from '@/components/ui/searchable-select';
import { Cpu, MemoryStick, HardDrive, Server, Monitor, CircuitBoard, Package, Tag } from 'lucide-react';
import inventario from '@/routes/inventario';
import { Modelo } from '../types';
import { cn } from '@/lib/utils';

interface TipoActivoOpcion {
    id: number;
    nombre: string;
}

/** Fabricante con los tipos de activo que produce (según cómo venga serializada la relación) */
interface FabricanteOpcion {
    id: number;
    nombre: string;
    tipoActivos?: TipoActivoOpcion[];
    tipo_activos?: TipoActivoOpcion[];
}

interface ModeloFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    modelo?: Modelo | null;
    onSuccess?: () => void;
    fabricantes?: FabricanteOpcion[];
    tipoActivos?: TipoActivoOpcion[];
}

export default function ModeloFormDialog({
    open,
    onOpenChange,
    modelo = null,
    onSuccess,
    fabricantes = [],
    tipoActivos = [],
}: ModeloFormDialogProps) {
    const isEditing = !!modelo;

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        nombre: modelo?.nombre || '',
        fabricante_id: modelo?.fabricante_id || '',
        tipo_activo_id: modelo?.tipo_activo_id || '',
        cpu: modelo?.cpu || '',
        ram_gb: modelo?.ram_gb || '',
        disco_duro_gb: modelo?.disco_duro_gb || '',
        tipo_disco_duro: modelo?.tipo_disco_duro || '',
        ssd_gb: modelo?.ssd_gb || '',
        gpu: modelo?.gpu || '',
        motherboard: modelo?.motherboard || '',
        estado: modelo?.estado ?? true,
    });

    useEffect(() => {
        if (open) {
            if (modelo) {
                setData({
                    nombre: modelo.nombre || '',
                    fabricante_id: modelo.fabricante_id || '',
                    tipo_activo_id: modelo.tipo_activo_id || '',
                    cpu: modelo.cpu || '',
                    ram_gb: modelo.ram_gb || '',
                    disco_duro_gb: modelo.disco_duro_gb || '',
                    tipo_disco_duro: modelo.tipo_disco_duro || '',
                    ssd_gb: modelo.ssd_gb || '',
                    gpu: modelo.gpu || '',
                    motherboard: modelo.motherboard || '',
                    estado: modelo.estado,
                });
            } else {
                reset();
            }
            clearErrors();
        }
    }, [open, modelo]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (isEditing) {
            put(inventario.modelos.update.url(modelo.id), {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    onOpenChange(false);
                    onSuccess?.();
                },
                onError: (errors) => {
                    console.error(errors);
                },
            });
        } else {
            post(inventario.modelos.store.url(), {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    onOpenChange(false);
                    onSuccess?.();
                },
                onError: (errors) => {
                    console.error(errors);
                },
            });
        }
    };

    // Determinar el icono del tipo de activo seleccionado
    const getTipoActivoIcon = (tipoId: number) => {
        const tipo = tipoActivos.find(t => t.id === tipoId);
        const nombre = tipo?.nombre?.toLowerCase() || '';
        if (nombre.includes('laptop') || nombre.includes('portatil')) return <Monitor className="h-5 w-5" />;
        if (nombre.includes('pc') || nombre.includes('computadora') || nombre.includes('equipo')) return <Monitor className="h-5 w-5" />;
        if (nombre.includes('impresora')) return <HardDrive className="h-5 w-5" />;
        if (nombre.includes('servidor')) return <Server className="h-5 w-5" />;
        if (nombre.includes('accesorio')) return <Package className="h-5 w-5" />;
        return <Tag className="h-5 w-5" />;
    };

    // Tipos de activo asociados al fabricante actualmente seleccionado.
    // Nota: Laravel serializa las relaciones cargadas con `snake_case` por
    // defecto ($snakeAttributes = true), así que aunque el método de la
    // relación se llame `tipoActivos()`, el JSON que llega puede traer la
    // key como `tipo_activos`. Soportamos ambas para no depender de eso.
    const fabricanteSeleccionado = data.fabricante_id
        ? fabricantes.find((f) => f.id === Number(data.fabricante_id))
        : null;
    const tipoActivosFiltrados =
        fabricanteSeleccionado?.tipoActivos ??
        fabricanteSeleccionado?.tipo_activos ??
        [];

    // Si el tipo de activo seleccionado ya no pertenece al fabricante actual
    // (porque cambiaste de fabricante, o estás editando un modelo cuyo tipo
    // ya no aplica), lo limpiamos. Sin esto, el <Select> queda con un `value`
    // que no coincide con ningún <SelectItem> renderizado, y Radix no puede
    // ubicarlo para abrir el popover -> el select deja de abrirse.
    useEffect(() => {
        if (
            data.tipo_activo_id &&
            !tipoActivosFiltrados.some((t) => t.id === Number(data.tipo_activo_id))
        ) {
            setData('tipo_activo_id', '');
        }
    }, [data.fabricante_id]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[650px] max-h-[95vh] p-0 overflow-hidden">
                {/* Header con gradiente */}
                <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent px-6 pt-6 pb-4 border-b">
                    <DialogHeader>
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                                {isEditing ? (
                                    <Cpu className="h-5 w-5 text-primary" />
                                ) : (
                                    <Package className="h-5 w-5 text-primary" />
                                )}
                            </div>
                            <div>
                                <DialogTitle className="text-xl">
                                    {isEditing ? 'Editar Modelo' : 'Nuevo Modelo'}
                                </DialogTitle>
                                <DialogDescription className="text-sm">
                                    {isEditing
                                        ? 'Actualiza la información del modelo'
                                        : 'Ingresa los datos del nuevo modelo'}
                                </DialogDescription>
                            </div>
                        </div>
                    </DialogHeader>
                </div>

                {/* Formulario con scroll */}
                <form onSubmit={handleSubmit} className="px-6 py-4 overflow-y-auto" style={{ maxHeight: 'calc(95vh - 180px)' }}>
                    <div className="space-y-6">
                        {/* Sección: Información Básica */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground border-b pb-2">
                                <Tag className="h-4 w-4" />
                                Información Básica
                            </div>

                            {/* Grid de 2 columnas: Fabricante + Tipo de Activo */}
                            <div className="grid grid-cols-2 gap-4">
                                {/* Fabricante */}
                                <div className="space-y-1.5">
                                    <Label className="text-sm font-medium">
                                        Fabricante <span className="text-red-500">*</span>
                                    </Label>
                                    <SearchableSelect
                                        value={data.fabricante_id ? String(data.fabricante_id) : ''}
                                        onValueChange={(value) => setData('fabricante_id', parseInt(value))}
                                        options={fabricantes}
                                        getDisplayName={(option) => option?.nombre || ''}
                                        placeholder="Buscar fabricante..."
                                        searchPlaceholder="Buscar fabricante..."
                                        disabled={processing}
                                        error={errors.fabricante_id}
                                        className="h-11 w-full"
                                    />
                                    {errors.fabricante_id && (
                                        <p className="text-xs text-red-500">{errors.fabricante_id}</p>
                                    )}
                                </div>

                                {/* Tipo de Activo */}
                                <div className="space-y-1.5">
                                    <Label className="text-sm font-medium">
                                        Tipo de Activo <span className="text-red-500">*</span>
                                    </Label>
                                    <Select
                                        value={data.tipo_activo_id ? String(data.tipo_activo_id) : ''}
                                        onValueChange={(value) => setData('tipo_activo_id', parseInt(value))}
                                        disabled={processing || !data.fabricante_id}
                                    >
                                        <SelectTrigger className={cn(
                                            "h-11 w-full text-base",
                                            errors.tipo_activo_id && "border-red-500"
                                        )}>
                                            <SelectValue placeholder={
                                                data.fabricante_id
                                                    ? "Selecciona un tipo"
                                                    : "Primero elige un fabricante"
                                            } />
                                        </SelectTrigger>
                                        <SelectContent className="w-full">
                                            {tipoActivosFiltrados.map((tipo) => (
                                                <SelectItem key={tipo.id} value={String(tipo.id)} className="py-2.5">
                                                    <div className="flex items-center gap-2">
                                                        {getTipoActivoIcon(tipo.id)}
                                                        <span>{tipo.nombre}</span>
                                                    </div>
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.tipo_activo_id && (
                                        <p className="text-xs text-red-500">{errors.tipo_activo_id}</p>
                                    )}
                                </div>
                            </div>

                            {/* Nombre del Modelo - ocupa todo el ancho */}
                            <div className="space-y-1.5">
                                <Label className="text-sm font-medium">
                                    Nombre del Modelo <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    value={data.nombre}
                                    onChange={(e) => setData('nombre', e.target.value)}
                                    placeholder="Ej: Latitude 5420, ProBook 450 G8..."
                                    className={cn("h-11 w-full text-base", errors.nombre && "border-red-500")}
                                    required
                                    autoFocus
                                />
                                {errors.nombre && (
                                    <p className="text-xs text-red-500">{errors.nombre}</p>
                                )}
                            </div>
                        </div>

                        {/* Sección: Especificaciones Técnicas */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground border-b pb-2">
                                <Cpu className="h-4 w-4" />
                                Especificaciones Técnicas
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {/* CPU */}
                                <div className="space-y-1.5">
                                    <Label className="text-xs text-muted-foreground flex items-center gap-1.5">
                                        <Cpu className="h-3.5 w-3.5" />
                                        CPU
                                    </Label>
                                    <Input
                                        value={data.cpu}
                                        onChange={(e) => setData('cpu', e.target.value)}
                                        placeholder="Intel Core i3-1215U"
                                        className="h-10 w-full text-sm"
                                    />
                                </div>

                                {/* RAM */}
                                <div className="space-y-1.5">
                                    <Label className="text-xs text-muted-foreground flex items-center gap-1.5">
                                        <MemoryStick className="h-3.5 w-3.5" />
                                        RAM (GB)
                                    </Label>
                                    <Input
                                        type="number"
                                        value={data.ram_gb}
                                        onChange={(e) => setData('ram_gb', e.target.value)}
                                        placeholder="8"
                                        className="h-10 w-full text-sm"
                                    />
                                </div>

                                {/* Disco Duro */}
                                <div className="space-y-1.5">
                                    <Label className="text-xs text-muted-foreground flex items-center gap-1.5">
                                        <HardDrive className="h-3.5 w-3.5" />
                                        Disco Duro (GB)
                                    </Label>
                                    <Input
                                        type="number"
                                        value={data.disco_duro_gb}
                                        onChange={(e) => setData('disco_duro_gb', e.target.value)}
                                        placeholder="500"
                                        className="h-10 w-full text-sm"
                                    />
                                </div>

                                {/* Tipo de Disco Duro */}
                                <div className="space-y-1.5">
                                    <Label className="text-xs text-muted-foreground">
                                        Tipo de Disco
                                    </Label>
                                    <Select
                                        value={data.tipo_disco_duro || ''}
                                        onValueChange={(value) => setData('tipo_disco_duro', value)}
                                    >
                                        <SelectTrigger className="h-10 w-full text-sm">
                                            <SelectValue placeholder="Seleccionar" />
                                        </SelectTrigger>
                                        <SelectContent className="w-full">
                                            <SelectItem value="">Sin especificar</SelectItem>
                                            <SelectItem value="SATA">SATA</SelectItem>
                                            <SelectItem value="SAS">SAS</SelectItem>
                                            <SelectItem value="NVMe">NVMe</SelectItem>
                                            <SelectItem value="M.2">M.2</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* SSD */}
                                <div className="space-y-1.5">
                                    <Label className="text-xs text-muted-foreground">
                                        SSD (GB)
                                    </Label>
                                    <Input
                                        type="number"
                                        value={data.ssd_gb}
                                        onChange={(e) => setData('ssd_gb', e.target.value)}
                                        placeholder="256"
                                        className="h-10 w-full text-sm"
                                    />
                                </div>

                                {/* GPU */}
                                <div className="space-y-1.5">
                                    <Label className="text-xs text-muted-foreground flex items-center gap-1.5">
                                        <Monitor className="h-3.5 w-3.5" />
                                        Tarjeta de Video
                                    </Label>
                                    <Input
                                        value={data.gpu}
                                        onChange={(e) => setData('gpu', e.target.value)}
                                        placeholder="Intel UHD Graphics"
                                        className="h-10 w-full text-sm"
                                    />
                                </div>

                                {/* Motherboard */}
                                <div className="space-y-1.5 col-span-2">
                                    <Label className="text-xs text-muted-foreground flex items-center gap-1.5">
                                        <CircuitBoard className="h-3.5 w-3.5" />
                                        Motherboard
                                    </Label>
                                    <Input
                                        value={data.motherboard}
                                        onChange={(e) => setData('motherboard', e.target.value)}
                                        placeholder="HP 86C9, Dell 0YJMCG"
                                        className="h-10 w-full text-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </form>

                {/* Footer con botones */}
                <div className="px-6 py-4 border-t bg-muted/30">
                    <div className="flex justify-end gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={processing}
                            className="h-11 px-6"
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="h-11 min-w-[120px]"
                            onClick={handleSubmit}
                        >
                            {processing ? (
                                <>
                                    <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                    {isEditing ? 'Actualizando...' : 'Creando...'}
                                </>
                            ) : (
                                isEditing ? 'Actualizar' : 'Crear'
                            )}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}