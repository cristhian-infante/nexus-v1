// resources/js/pages/inventario/actas/components/ActaVenta.tsx
// Venta del equipo: precio y cronograma de descuento en planilla, y anulación mientras no se firme.
import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import { BadgeDollarSign, Ban } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import actasRoutes from '@/routes/inventario/actas';
import type { Acta } from '../types/types';

export const soles = (monto: number | string) =>
    new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: 'PEN',
    }).format(Number(monto));

/** "2026-11" → "Noviembre 2026" */
export function periodoTexto(periodo: string): string {
    const [anio, mes] = periodo.split('-').map(Number);
    const texto = new Date(anio, mes - 1, 1).toLocaleDateString('es-PE', {
        month: 'long',
        year: 'numeric',
    });
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function ActaVenta({ acta }: { acta: Acta }) {
    const cuotas = acta.cronograma_venta ?? [];

    return (
        <Card className="overflow-hidden">
            <div className="flex items-center justify-between gap-2.5 border-b px-4 py-2.5">
                <div className="flex items-center gap-2.5">
                    <BadgeDollarSign className="h-4 w-4 text-muted-foreground" />
                    <h3 className="text-sm font-semibold">Venta del equipo</h3>
                </div>
                <span className="text-sm font-semibold tabular-nums">
                    {soles(acta.precio_venta ?? 0)}
                </span>
            </div>
            <div className="px-4 py-3">
                <p className="mb-2 text-xs text-muted-foreground">
                    Descuento en planilla en {cuotas.length}{' '}
                    {cuotas.length === 1 ? 'cuota' : 'cuotas'}, según la
                    autorización que firma el comprador.
                </p>
                <div className="overflow-hidden rounded-lg border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted text-xs text-muted-foreground">
                            <tr>
                                <th className="px-3 py-2 text-left font-medium">
                                    Ítem
                                </th>
                                <th className="px-3 py-2 text-left font-medium">
                                    Periodo
                                </th>
                                <th className="px-3 py-2 text-right font-medium">
                                    Monto
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {cuotas.map((c) => (
                                <tr key={c.item}>
                                    <td className="px-3 py-1.5 tabular-nums">
                                        {c.item}
                                    </td>
                                    <td className="px-3 py-1.5">
                                        {periodoTexto(c.periodo)}
                                    </td>
                                    <td className="px-3 py-1.5 text-right tabular-nums">
                                        {soles(c.monto)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot className="border-t bg-muted/50 font-semibold">
                            <tr>
                                <td
                                    colSpan={2}
                                    className="px-3 py-2 text-right"
                                >
                                    Total
                                </td>
                                <td className="px-3 py-2 text-right tabular-nums">
                                    {soles(
                                        cuotas.reduce(
                                            (t, c) => t + Number(c.monto),
                                            0,
                                        ),
                                    )}
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
        </Card>
    );
}

/** TI anula una venta que aún no se firma: el equipo vuelve a estar disponible. */
export function AnularVentaButton({ acta }: { acta: Acta }) {
    const [open, setOpen] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        motivo: '',
    });

    const anular = (e: React.FormEvent) => {
        e.preventDefault();
        post(actasRoutes.anularVenta(acta.id).url, {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setOpen(false);
            },
        });
    };

    return (
        <>
            <Button
                variant="outline"
                className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                onClick={() => setOpen(true)}
            >
                <Ban className="mr-2 h-4 w-4" /> Anular venta
            </Button>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="sm:max-w-md">
                    <form onSubmit={anular}>
                        <DialogHeader>
                            <DialogTitle>
                                Anular la venta {acta.codigo_documento}
                            </DialogTitle>
                            <DialogDescription>
                                El acta queda rechazada y el equipo vuelve a
                                estar disponible.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-1.5 py-4">
                            <Label
                                htmlFor="motivo_anulacion"
                                className="required"
                            >
                                Motivo
                            </Label>
                            <Textarea
                                id="motivo_anulacion"
                                rows={3}
                                value={data.motivo}
                                onChange={(e) =>
                                    setData('motivo', e.target.value)
                                }
                                placeholder="El colaborador desistió de la compra…"
                            />
                            {errors.motivo && (
                                <p className="text-xs text-red-500">
                                    {errors.motivo}
                                </p>
                            )}
                        </div>
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setOpen(false)}
                                disabled={processing}
                            >
                                Cancelar
                            </Button>
                            <Button
                                type="submit"
                                variant="destructive"
                                disabled={processing || !data.motivo.trim()}
                            >
                                Anular venta
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
