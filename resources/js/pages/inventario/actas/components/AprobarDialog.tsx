// resources/js/pages/inventario/actas/components/AprobarDialog.tsx
import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CheckCircle2 } from 'lucide-react';
import actasRoutes from '@/routes/inventario/actas';
import { SignatureCanvas } from './SignatureCanvas';
import { Acta } from '../types/types';

interface Props {
    acta: Acta;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function AprobarDialog({ acta, open, onOpenChange }: Props) {
    const [firma, setFirma] = useState<string | null>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        firma_base64: '',
        observaciones_usuario: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!firma) return;

        setData('firma_base64', firma);

        post(actasRoutes.aprobar(acta.id).url, {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setFirma(null);
                onOpenChange(false);
            },
        });
    };

    const handleClose = (open: boolean) => {
        if (!open) {
            reset();
            setFirma(null);
        }
        onOpenChange(open);
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        Aprobar Acta
                    </DialogTitle>
                    <DialogDescription>
                        Firma el acta <strong>{acta.codigo_documento}</strong> para confirmar
                        que recibiste el equipo en las condiciones descritas.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Observaciones opcionales */}
                    <div className="space-y-2">
                        <Label htmlFor="observaciones">
                            Observaciones (opcional)
                        </Label>
                        <Textarea
                            id="observaciones"
                            value={data.observaciones_usuario}
                            onChange={(e) => setData('observaciones_usuario', e.target.value)}
                            placeholder="Ej: Recibido conforme, todo funciona correctamente..."
                            rows={3}
                            disabled={processing}
                        />
                        {errors.observaciones_usuario && (
                            <p className="text-xs text-red-500">
                                {errors.observaciones_usuario}
                            </p>
                        )}
                    </div>

                    {/* Firma */}
                    <div className="space-y-2">
                        <Label className="required">Tu firma</Label>
                        <SignatureCanvas onChange={setFirma} disabled={processing} />
                        {!firma && (
                            <p className="text-xs text-muted-foreground">
                                Necesitas firmar para poder aprobar el acta.
                            </p>
                        )}
                        {errors.firma_base64 && (
                            <p className="text-xs text-red-500">{errors.firma_base64}</p>
                        )}
                    </div>

                    {/* Botones */}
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
                            disabled={processing || !firma}
                            className="bg-emerald-600 hover:bg-emerald-700"
                        >
                            {processing ? (
                                <>
                                    <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                    Aprobando...
                                </>
                            ) : (
                                <>
                                    <CheckCircle2 className="h-4 w-4 mr-2" />
                                    Aprobar y Firmar
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}