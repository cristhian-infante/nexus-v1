import { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import inventario from '@/routes/inventario';
import { SistemaOperativo } from '../types/types';
import { Textarea } from '@/components/ui/textarea';

interface SistemasOperativosFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    sistemaOperativo?: SistemaOperativo | null;
    onSuccess?: () => void;
}

export default function SistemasOperativosFormDialog({
    open,
    onOpenChange,
    sistemaOperativo = null,
    onSuccess,
}: SistemasOperativosFormDialogProps) {
    const isEditing = !!sistemaOperativo;

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        nombre: sistemaOperativo?.nombre || '',
        version: sistemaOperativo?.version || '',
        descripcion: sistemaOperativo?.descripcion || '',
        estado: sistemaOperativo?.estado ?? true,
    });

    useEffect(() => {
        if (open) {
            if (sistemaOperativo) {
                setData({
                    nombre: sistemaOperativo.nombre,
                    version: sistemaOperativo.version || '',
                    descripcion: sistemaOperativo.descripcion || '',
                    estado: sistemaOperativo.estado,
                });
            } else {
                reset();
            }
            clearErrors();
        }
    }, [open, sistemaOperativo]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEditing) {
            put(inventario.sistemasOperativos.update.url(sistemaOperativo.id), {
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
            post(inventario.sistemasOperativos.store.url(), {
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
                        {isEditing ? 'Editar Sistema Operativo' : 'Nuevo Sistema Operativo'}
                    </DialogTitle>
                    <DialogDescription>
                        {isEditing
                            ? 'Actualiza la información del Sistema Operativo'
                            : 'Ingresa los datos del nuevo Sistema Operativo'}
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
                            onChange={e => setData('nombre', e.target.value)}
                            placeholder="Ej: Windows, MacOS, Linux..."
                            className={errors.nombre ? 'border-red-500' : ''}
                            required
                            autoFocus
                        />
                        {errors.nombre && (
                            <p className="text-sm text-red-500">{errors.nombre}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="version" className="required">
                            Version
                        </Label>
                        <Input
                            id="version"
                            value={data.version}
                            onChange={(e) => setData('version', e.target.value)}
                            placeholder="Ej: 11, 14, Ubuntu 24.04..."
                            className={errors.version ? 'border-red-500' : ''}
                            required
                        />
                        {errors.version && (
                            <p className="text-sm text-red-500">{errors.version}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="descripcion">
                            Descripción
                        </Label>
                        <Textarea
                            id="descripcion"
                            value={data.descripcion}
                            onChange={(e) => setData('descripcion', e.target.value)}
                            placeholder="Ej: Windows 11, MacOS Ventura, Ubuntu 22.04..."
                            className={errors.descripcion ? 'border-red-500' : ''}
                            rows={5}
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