// resources/js/pages/operaciones/vacaciones/components/RegistrarVacacionDialog.tsx
// Registro de vacaciones: colaborador, desde-hasta y observaciones. Al guardar se le pide su formato.
import { useForm } from '@inertiajs/react';
import { CalendarDays } from 'lucide-react';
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
import { SearchableSelect } from '@/components/ui/searchable-select';
import { Textarea } from '@/components/ui/textarea';
import vacaciones from '@/routes/operaciones/vacaciones';
import type { Colaborador } from '../types';
import { codigoVacacion, diasEntre } from './comunes';

export function RegistrarVacacionDialog({
    open,
    onOpenChange,
    colaboradores,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    colaboradores: Colaborador[];
}) {
    const { data, setData, post, processing, errors, reset, clearErrors } =
        useForm({
            user_id: '',
            fecha_inicio: '',
            fecha_fin: '',
            observaciones: '',
        });

    const dias = diasEntre(data.fecha_inicio, data.fecha_fin);

    const cerrar = (abierto: boolean) => {
        if (!abierto) {
            reset();
            clearErrors();
        }

        onOpenChange(abierto);
    };

    const guardar = (e: React.FormEvent) => {
        e.preventDefault();
        post(vacaciones.store.url(), {
            onSuccess: () => cerrar(false),
        });
    };

    return (
        <Dialog open={open} onOpenChange={cerrar}>
            <DialogContent className="sm:max-w-lg">
                <form onSubmit={guardar} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <CalendarDays className="size-5 text-primary" />
                            Registrar vacaciones
                        </DialogTitle>
                        <DialogDescription>
                            Al guardar, el colaborador recibe un aviso para
                            subir su formato de vacaciones.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-1.5">
                        <SearchableSelect
                            label="Colaborador de TI"
                            required
                            value={data.user_id}
                            onValueChange={(valor) => setData('user_id', valor)}
                            options={colaboradores}
                            getDisplayName={(c: Colaborador) =>
                                c.documento
                                    ? `${c.nombre} · ${c.documento}`
                                    : c.nombre
                            }
                            placeholder="Buscar colaborador..."
                            searchPlaceholder="Nombre o DNI..."
                            error={errors.user_id}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <Label htmlFor="fecha_inicio" className="required">
                                Desde
                            </Label>
                            <Input
                                id="fecha_inicio"
                                type="date"
                                value={data.fecha_inicio}
                                onChange={(e) =>
                                    setData('fecha_inicio', e.target.value)
                                }
                            />
                            <InputError message={errors.fecha_inicio} />
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="fecha_fin" className="required">
                                Hasta
                            </Label>
                            <Input
                                id="fecha_fin"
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
                        <Label htmlFor="observaciones">Observaciones</Label>
                        <Textarea
                            id="observaciones"
                            rows={2}
                            value={data.observaciones}
                            onChange={(e) =>
                                setData('observaciones', e.target.value)
                            }
                            placeholder="Permiso, Día del Trabajo…"
                        />
                        <InputError message={errors.observaciones} />
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => cerrar(false)}
                            disabled={processing}
                        >
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Registrando…' : 'Registrar'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
