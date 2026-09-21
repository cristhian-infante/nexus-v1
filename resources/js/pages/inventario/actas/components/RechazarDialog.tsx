// resources/js/pages/inventario/actas/components/RechazarDialog.tsx
import { useForm } from '@inertiajs/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { XCircle } from 'lucide-react';
import actasRoutes from '@/routes/inventario/actas';
import { Acta } from '../types/types';

interface Props {
    acta: Acta;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function RechazarDialog({ acta, open, onOpenChange }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        motivo_rechazo: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post(actasRoutes.rechazar(acta.id).url, {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                onOpenChange(false);
            },
        });
    };

    const handleClose = (open: boolean) => {
        if (!open) reset();
        onOpenChange(open);
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-red-600">
                        <XCircle className="h-5 w-5" />
                        Rechazar Acta
                    </DialogTitle>
                    <DialogDescription>
                        Indica el motivo por el cual rechazas el acta{' '}
                        <strong>{acta.codigo_documento}</strong>. El administrador será
                        notificado para corregir y reenviar.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="motivo" className="required">
                            Motivo del rechazo
                        </Label>
                        <Textarea
                            id="motivo"
                            value={data.motivo_rechazo}
                            onChange={(e) => setData('motivo_rechazo', e.target.value)}
                            placeholder="Ej: El mouse no funciona correctamente, falta el cargador..."
                            rows={5}
                            disabled={processing}
                            required
                            minLength={10}
                        />
                        <p className="text-xs text-muted-foreground">
                            Mínimo 10 caracteres.
                        </p>
                        {errors.motivo_rechazo && (
                            <p className="text-xs text-red-500">{errors.motivo_rechazo}</p>
                        )}
                    </div>

                    <div className="flex justify-end gap-2 pt-2 border-t">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleClose(false)}
                            disabled={processing}
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="submit"
                            variant="destructive"
                            disabled={processing || data.motivo_rechazo.length < 10}
                        >
                            {processing ? (
                                <>
                                    <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                    Rechazando...
                                </>
                            ) : (
                                <>
                                    <XCircle className="h-4 w-4 mr-2" />
                                    Rechazar Acta
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}