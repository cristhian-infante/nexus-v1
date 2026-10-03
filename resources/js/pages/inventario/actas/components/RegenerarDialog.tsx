// resources/js/pages/inventario/actas/components/RegenerarDialog.tsx
import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm } from '@inertiajs/react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { RefreshCw, AlertTriangle } from 'lucide-react';
import actasRoutes from '@/routes/inventario/actas';
import { Acta } from '../types/types';

interface Props {
    acta: Acta;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const CHECKLIST_LABELS: Record<string, string> = {
    usuario_admin: 'Usuario administrador',
    vpn: 'VPN',
    office: 'Office',
    siga: 'ERP SIGA',
    antivirus: 'Antivirus',
};

export function RegenerarDialog({ acta, open, onOpenChange }: Props) {
    const esEntrega = acta.tipo_documento === 'ENTREGA';

    const { data, setData, post, processing, errors, reset } = useForm({
        observaciones_admin: acta.observaciones_admin ?? '',
        checklist: acta.checklist_configuracion ?? {
            usuario_admin: false,
            vpn: false,
            office: false,
            siga: false,
            antivirus: false,
        },
        motivo_devolucion: acta.motivo_devolucion ?? '',
        estado_fisico: acta.estado_fisico_equipo ?? 'BUENO',
        accesorios: acta.accesorios_devueltos ?? [],
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post(actasRoutes.regenerar(acta.id).url, {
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

    const toggleChecklistItem = (key: string) => {
        setData('checklist', {
            ...data.checklist,
            [key]: !data.checklist[key as keyof typeof data.checklist],
        });
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <RefreshCw className="h-5 w-5 text-amber-600" />
                        Regenerar Acta
                    </DialogTitle>
                    <DialogDescription>
                        Corrige los datos del acta <strong>{acta.codigo_documento}</strong>{' '}
                        y genera una nueva versión. El usuario será notificado para
                        aprobarla nuevamente.
                    </DialogDescription>
                </DialogHeader>

                {/* Motivo del rechazo (informativo) */}
                {acta.motivo_rechazo && (
                    <div className="p-3 rounded-lg border border-red-200 bg-red-50">
                        <p className="text-xs font-semibold text-red-700 flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4" />
                            Motivo del rechazo anterior
                        </p>
                        <p className="text-sm text-red-800 mt-1">
                            {acta.motivo_rechazo}
                        </p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Observaciones admin */}
                    <div className="space-y-2">
                        <Label htmlFor="observaciones">
                            Observaciones del administrador
                        </Label>
                        <Textarea
                            id="observaciones"
                            value={data.observaciones_admin}
                            onChange={(e) =>
                                setData('observaciones_admin', e.target.value)
                            }
                            placeholder="Ej: Se corrigió: mouse nuevo, cargador incluido..."
                            rows={3}
                            disabled={processing}
                        />
                        {errors.observaciones_admin && (
                            <p className="text-xs text-red-500">
                                {errors.observaciones_admin}
                            </p>
                        )}
                    </div>

                    {/* Checklist (solo entregas) */}
                    {esEntrega && (
                        <div className="space-y-2">
                            <Label>Checklist de configuración</Label>
                            <div className="grid grid-cols-2 gap-2 p-3 border rounded-lg">
                                {Object.entries(CHECKLIST_LABELS).map(
                                    ([key, label]) => (
                                        <div
                                            key={key}
                                            className="flex items-center gap-2"
                                        >
                                            <Checkbox
                                                id={`check-${key}`}
                                                checked={
                                                    data.checklist[
                                                        key as keyof typeof data.checklist
                                                    ]
                                                }
                                                onCheckedChange={() =>
                                                    toggleChecklistItem(key)
                                                }
                                                disabled={processing}
                                            />
                                            <Label
                                                htmlFor={`check-${key}`}
                                                className="text-sm font-normal cursor-pointer"
                                            >
                                                {label}
                                            </Label>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    )}

                    {/* Datos de devolución (solo devoluciones) */}
                    {!esEntrega && (
                        <>
                            <div className="space-y-2">
                                <Label htmlFor="motivo_devolucion">
                                    Motivo de devolución
                                </Label>
                                <Textarea
                                    id="motivo_devolucion"
                                    value={data.motivo_devolucion}
                                    onChange={(e) =>
                                        setData('motivo_devolucion', e.target.value)
                                    }
                                    rows={2}
                                    disabled={processing}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="estado_fisico">
                                    Estado físico del equipo
                                </Label>
                                <Select
                                    value={data.estado_fisico}
                                    onValueChange={(v) => setData('estado_fisico', v as any)}
                                    disabled={processing}
                                >
                                    <SelectTrigger id="estado_fisico" className="w-full">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="BUENO">Bueno</SelectItem>
                                        <SelectItem value="REGULAR">Regular</SelectItem>
                                        <SelectItem value="DAÑADO">Dañado</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </>
                    )}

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
                            disabled={processing}
                            className="bg-amber-600 hover:bg-amber-700"
                        >
                            {processing ? (
                                <>
                                    <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                    Regenerando...
                                </>
                            ) : (
                                <>
                                    <RefreshCw className="h-4 w-4 mr-2" />
                                    Regenerar y Enviar
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}