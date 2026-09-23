// resources/js/pages/software/components/SoftwareFormDialog.tsx
import { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import software from '@/routes/software';
import type { Software, TipoSoftware } from '../types';
import { useTipoSoftware } from '../hooks/use-tipo-software';

// Radix Select no admite value="" en un item
const SIN_ARQUITECTURA = 'none';

const PLACEHOLDERS: Record<TipoSoftware, { nombre: string; version: string; fabricante: string }> = {
    sistema_operativo: { nombre: 'Ej: Microsoft Windows', version: 'Ej: 11 Pro', fabricante: 'Ej: Microsoft' },
    antivirus: { nombre: 'Ej: Sophos', version: 'Ej: 2026.2.1.3', fabricante: 'Ej: Sophos' },
    aplicacion: { nombre: 'Ej: Microsoft Office', version: 'Ej: 2021', fabricante: 'Ej: Microsoft' },
};

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: Software | null;
    onSuccess?: () => void;
}

const valoresIniciales = (item: Software | null) => ({
    nombre: item?.nombre ?? '',
    nombre_mostrar: item?.nombre_mostrar ?? '',
    version: item?.version ?? '',
    fabricante: item?.fabricante ?? '',
    arquitectura: item?.arquitectura ?? '',
    descripcion: item?.descripcion ?? '',
    requiere_licencia: item?.requiere_licencia ?? false,
    estado: item?.estado ?? true,
});

export default function SoftwareFormDialog({ open, onOpenChange, item = null, onSuccess }: Props) {
    const { slug, etiqueta, tipoActual, arquitecturas } = useTipoSoftware();
    const isEditing = !!item;
    const placeholders = PLACEHOLDERS[tipoActual];

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm(valoresIniciales(item));

    useEffect(() => {
        if (open) {
            if (item) {
                setData(valoresIniciales(item));
            } else {
                reset();
            }
            clearErrors();
        }
    }, [open, item]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const opciones = {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                onOpenChange(false);
                onSuccess?.();
            },
        };

        if (isEditing) {
            put(software.update.url({ tipo: slug, software: item.id }), opciones);
        } else {
            post(software.store.url({ tipo: slug }), opciones);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[560px]">
                <DialogHeader>
                    <DialogTitle>
                        {isEditing ? `Editar ${etiqueta.toLowerCase()}` : `Nuevo registro: ${etiqueta.toLowerCase()}`}
                    </DialogTitle>
                    <DialogDescription>
                        {isEditing ? 'Actualiza la información del registro' : 'Ingresa los datos del nuevo registro'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Campo id="nombre" label="Nombre" error={errors.nombre} requerido>
                            <Input
                                id="nombre"
                                value={data.nombre}
                                onChange={(e) => setData('nombre', e.target.value)}
                                placeholder={placeholders.nombre}
                                className={errors.nombre ? 'border-red-500' : ''}
                                required
                                autoFocus
                            />
                        </Campo>

                        <Campo id="version" label="Versión" error={errors.version}>
                            <Input
                                id="version"
                                value={data.version}
                                onChange={(e) => setData('version', e.target.value)}
                                placeholder={placeholders.version}
                                className={errors.version ? 'border-red-500' : ''}
                            />
                        </Campo>
                    </div>

                    <Campo id="nombre_mostrar" label="Nombre a mostrar" error={errors.nombre_mostrar}>
                        <Input
                            id="nombre_mostrar"
                            value={data.nombre_mostrar}
                            onChange={(e) => setData('nombre_mostrar', e.target.value)}
                            placeholder="Nombre completo que se verá en equipos y actas"
                        />
                    </Campo>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Campo id="fabricante" label="Fabricante" error={errors.fabricante}>
                            <Input
                                id="fabricante"
                                value={data.fabricante}
                                onChange={(e) => setData('fabricante', e.target.value)}
                                placeholder={placeholders.fabricante}
                            />
                        </Campo>

                        <Campo id="arquitectura" label="Arquitectura" error={errors.arquitectura}>
                            <Select
                                value={data.arquitectura || SIN_ARQUITECTURA}
                                onValueChange={(v) => setData('arquitectura', v === SIN_ARQUITECTURA ? '' : v)}
                            >
                                <SelectTrigger id="arquitectura">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value={SIN_ARQUITECTURA}>Sin especificar</SelectItem>
                                    {arquitecturas.map((a) => (
                                        <SelectItem key={a} value={a}>
                                            {a}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Campo>
                    </div>

                    <Campo id="descripcion" label="Descripción" error={errors.descripcion}>
                        <Textarea
                            id="descripcion"
                            value={data.descripcion}
                            onChange={(e) => setData('descripcion', e.target.value)}
                            rows={3}
                        />
                    </Campo>

                    <div className="flex items-center justify-between rounded-md border p-3">
                        <div>
                            <Label htmlFor="requiere_licencia">Requiere licencia</Label>
                            <p className="text-xs text-muted-foreground">
                                Actívalo si se compra una licencia para poder usarlo
                            </p>
                        </div>
                        <Switch
                            id="requiere_licencia"
                            checked={data.requiere_licencia}
                            onCheckedChange={(v) => setData('requiere_licencia', v)}
                        />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={processing}>
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? (
                                <>
                                    <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                    {isEditing ? 'Actualizando...' : 'Creando...'}
                                </>
                            ) : isEditing ? (
                                'Actualizar'
                            ) : (
                                'Crear'
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}

function Campo({
    id,
    label,
    error,
    requerido,
    children,
}: {
    id: string;
    label: string;
    error?: string;
    requerido?: boolean;
    children: React.ReactNode;
}) {
    return (
        <div className="space-y-2">
            <Label htmlFor={id} className={requerido ? 'required' : ''}>
                {label}
            </Label>
            {children}
            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    );
}
