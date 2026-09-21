// resources/js/pages/inventario/asignaciones/create/components/CrearPersonaDialog.tsx

import { useForm, router } from '@inertiajs/react';
import {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import inventario from '@/routes/inventario';

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function CrearPersonaDialog({ open, onOpenChange }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        nombres: '',
        apellidos: '',
        numero_documento: '',
        correo: '',
        empresa_id: '',
        cargo_id: '',
        tipo_documento: 'DNI',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(inventario.personas.store(), {
            preserveScroll: true,
            onSuccess: () => {
                //toast.success('Persona creada correctamente');
                onOpenChange(false);
                reset();
                router.reload({ only: ['personas'] });
            },
            onError: () => toast.error('Error al crear la persona'),
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Crear Nueva Persona</DialogTitle>
                    <DialogDescription>
                        Ingresa los datos para asignarle el equipo
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <Label className="required text-sm">Nombres</Label>
                            <Input
                                value={data.nombres}
                                onChange={(e) => setData('nombres', e.target.value)}
                                placeholder="Nombres"
                                className={errors.nombres ? 'border-red-500' : ''}
                                required
                            />
                            {errors.nombres && <p className="text-xs text-red-500">{errors.nombres}</p>}
                        </div>
                        <div className="space-y-1.5">
                            <Label className="required text-sm">Apellidos</Label>
                            <Input
                                value={data.apellidos}
                                onChange={(e) => setData('apellidos', e.target.value)}
                                placeholder="Apellidos"
                                className={errors.apellidos ? 'border-red-500' : ''}
                                required
                            />
                            {errors.apellidos && <p className="text-xs text-red-500">{errors.apellidos}</p>}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <Label className="required text-sm">DNI</Label>
                            <Input
                                value={data.numero_documento}
                                onChange={(e) => setData('numero_documento', e.target.value)}
                                placeholder="DNI"
                                className={errors.numero_documento ? 'border-red-500' : ''}
                                required
                            />
                            {errors.numero_documento && <p className="text-xs text-red-500">{errors.numero_documento}</p>}
                        </div>
                        <div className="space-y-1.5">
                            <Label className="text-sm">Correo</Label>
                            <Input
                                value={data.correo}
                                onChange={(e) => setData('correo', e.target.value)}
                                placeholder="correo@ejemplo.com"
                                className={errors.correo ? 'border-red-500' : ''}
                            />
                            {errors.correo && <p className="text-xs text-red-500">{errors.correo}</p>}
                        </div>
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={processing}>
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Creando...' : 'Crear Persona'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}