import { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import inventario from '@/routes/inventario';
import { TipoActivo } from '../types/types';
import { Textarea } from '@/components/ui/textarea';

interface TipoActivoFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    tipoActivo?: TipoActivo | null;
    onSuccess?: () => void;
}

export default function TipoActivoFormDialog({
    open,
    onOpenChange,
    tipoActivo = null,
    onSuccess,
}: TipoActivoFormDialogProps) {
    const isEditing = !!tipoActivo;

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        nombre: tipoActivo?.nombre || '',
        abreviatura: tipoActivo?.abreviatura || '',
        descripcion: tipoActivo?.descripcion || '',
        estado: tipoActivo?.estado ?? true,
    });

    useEffect(() => {
        if (open) {
            if (tipoActivo) {
                setData({
                    nombre: tipoActivo.nombre,
                    abreviatura: tipoActivo.abreviatura,
                    descripcion: tipoActivo.descripcion || '',
                    estado: tipoActivo.estado,
                });
            } else {
                reset();
            }
            clearErrors();
        }
    }, [open, tipoActivo]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEditing) {
            put(inventario.tipoActivos.update.url(tipoActivo.id), {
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
            post(inventario.tipoActivos.store.url(), {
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

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>
                        {isEditing ? 'Editar Tipo de Activo' : 'Nuevo Tipo de Activo'}
                    </DialogTitle>
                    <DialogDescription>
                        {isEditing
                            ? 'Actualiza la información del tipo de activo'
                            : 'Ingresa los datos del nuevo tipo de activo'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="nombre" className="required">
                            Nombre
                        </Label>
                        <Input
                            id="nombre"
                            value={data.nombre}
                            onChange={(e) => setData('nombre', e.target.value)}
                            placeholder="Ej: Computadora, Smartphone, Teclado..."
                            className={errors.nombre ? 'border-red-500' : ''}
                            required
                            autoFocus
                        />
                        {errors.nombre && (
                            <p className="text-sm text-red-500">{errors.nombre}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="abreviatura" className="required">
                            Abreviatura
                        </Label>
                        <Input
                            id="abreviatura"
                            value={data.abreviatura}
                            onChange={(e) => setData('abreviatura', e.target.value)}
                            placeholder="Ej: COMP, SMAR, TEC..."
                            className={errors.abreviatura ? 'border-red-500' : ''}
                            required
                        />
                        {errors.abreviatura && (
                            <p className="text-sm text-red-500">{errors.abreviatura}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="descripcion" className="required">
                            Descripción
                        </Label>
                        <Textarea
                            id="descripcion"
                            value={data.descripcion}
                            onChange={(e) => setData('descripcion', e.target.value)}
                            placeholder="Ej: Computadora de escritorio, Laptop, Impresora..."
                            className={errors.descripcion ? 'border-red-500' : ''}
                            required
                        />
                        {errors.descripcion && (
                            <p className="text-sm text-red-500">{errors.descripcion}</p>
                        )}
                    </div>

                    <div className="flex justify-end gap-2 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={processing}
                        >
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={processing}>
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
                </form>
            </DialogContent>
        </Dialog>
    );
}