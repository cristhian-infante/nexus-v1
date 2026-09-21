import { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import inventario from '@/routes/inventario';
import { Textarea } from '@/components/ui/textarea';
import { Antivirus } from '../types';

interface AntivirusFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    antivirus?: Antivirus | null;
    onSuccess?: () => void;
}

export default function AntivirusFormDialog({
    open,
    onOpenChange,
    antivirus = null,
    onSuccess,
}: AntivirusFormDialogProps) {
    const isEditing = !!antivirus;

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        nombre: antivirus?.nombre || '',
        version: antivirus?.version || '',
        estado: antivirus?.estado ?? true,
    });

    useEffect(() => {
        if (open) {
            if (antivirus) {
                setData({
                    nombre: antivirus.nombre,
                    version: antivirus.version || '',
                    estado: antivirus.estado,
                });
            } else {
                reset();
            }
            clearErrors();
        }
    }, [open, antivirus]);



    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEditing) {
            put(inventario.antivirus.update.url(antivirus.id), {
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
            post(inventario.antivirus.store.url(), {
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
                        {isEditing ? 'Editar Antivirus' : 'Nuevo Antivirus'}
                    </DialogTitle>
                    <DialogDescription>
                        {isEditing
                            ? 'Actualiza la información del Antivirus'
                            : 'Ingresa los datos del nuevo Antivirus'}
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
                            placeholder="Ej: McAfee Endpoint Security"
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
                            placeholder="Ej: 10.9.546"
                            className={errors.version ? 'border-red-500' : ''}
                            required
                        />
                        {errors.version && (
                            <p className="text-sm text-red-500">{errors.version}</p>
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