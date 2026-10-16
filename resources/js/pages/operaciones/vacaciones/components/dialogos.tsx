// resources/js/pages/operaciones/vacaciones/components/dialogos.tsx
// Diálogos del detalle: motivo (devolver el formato o anular) y cambio de fechas.
import { useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import vacaciones from '@/routes/operaciones/vacaciones';
import type { VacacionDetalle } from '../types';
import { codigoVacacion, diasEntre } from './comunes';

/** Pide un motivo y lo envía a la ruta indicada (observar o anular). */
export function MotivoDialog({
    open,
    onOpenChange,
    url,
    titulo,
    descripcion,
    etiqueta,
    placeholder,
    textoBoton,
    destructivo = false,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    url: string;
    titulo: string;
    descripcion: string;
    etiqueta: string;
    placeholder: string;
    textoBoton: string;
    destructivo?: boolean;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        motivo: '',
    });

    const enviar = (e: React.FormEvent) => {
        e.preventDefault();
        post(url, {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                onOpenChange(false);
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <form onSubmit={enviar} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle>{titulo}</DialogTitle>
                        <DialogDescription>{descripcion}</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-1.5">
                        <Label htmlFor="motivo" className="required">
                            {etiqueta}
                        </Label>
                        <Textarea
                            id="motivo"
                            rows={3}
                            value={data.motivo}
                            onChange={(e) => setData('motivo', e.target.value)}
                            placeholder={placeholder}
                        />
                        <InputError message={errors.motivo} />
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={processing}
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="submit"
                            variant={destructivo ? 'destructive' : 'default'}
                            disabled={processing || !data.motivo.trim()}
                        >
                            {textoBoton}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

/** Cambia las fechas u observaciones mientras las vacaciones no empiecen. */
export function EditarFechasDialog({
    open,
    onOpenChange,
    vacacion,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    vacacion: VacacionDetalle;
}) {
    const { data, setData, put, processing, errors } = useForm({
        fecha_inicio: vacacion.fecha_inicio,
        fecha_fin: vacacion.fecha_fin,
        observaciones: vacacion.observaciones ?? '',
    });

    const dias = diasEntre(data.fecha_inicio, data.fecha_fin);

    const guardar = (e: React.FormEvent) => {
        e.preventDefault();
        put(vacaciones.update.url(vacacion.id), {
            preserveScroll: true,
            onSuccess: () => onOpenChange(false),
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <form onSubmit={guardar} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle>Cambiar fechas</DialogTitle>
                        <DialogDescription>
                            El código se actualiza con la semana de la nueva
                            fecha de inicio.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <Label htmlFor="editar_inicio" className="required">
                                Desde
                            </Label>
                            <Input
                                id="editar_inicio"
                                type="date"
                                value={data.fecha_inicio}
                                onChange={(e) =>
                                    setData('fecha_inicio', e.target.value)
                                }
                            />
                            <InputError message={errors.fecha_inicio} />
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="editar_fin" className="required">
                                Hasta
                            </Label>
                            <Input
                                id="editar_fin"
                                type="date"
                                min={data.fecha_inicio || undefined}
                                value={data.fecha_fin}
                                onChange={(e) =>
                                    setData('fecha_fin', e.target.value)
                                }
                            />
                            <InputError message={errors.fecha_fin} />
                        </div>
                    </div>
                    {dias > 0 && (
                        <p className="rounded-md bg-muted px-3 py-2 text-sm">
                            <span className="font-semibold">
                                Vacaciones {codigoVacacion(data.fecha_inicio)}
                            </span>{' '}
                            · {dias} {dias === 1 ? 'día' : 'días'} calendario
                        </p>
                    )}
                    <div className="space-y-1.5">
                        <Label htmlFor="editar_observaciones">
                            Observaciones
                        </Label>
                        <Textarea
                            id="editar_observaciones"
                            rows={2}
                            value={data.observaciones}
                            onChange={(e) =>
                                setData('observaciones', e.target.value)
                            }
                        />
                        <InputError message={errors.observaciones} />
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={processing}
                        >
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={processing}>
                            Guardar
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
