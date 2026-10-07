// resources/js/pages/inventario/equipos/components/dialogs/VenderEquipoDialog.tsx
// Venta de un equipo disponible a un colaborador (formato OSFC-TI-FT-06), con descuento en cuotas.
import { useMemo, useState } from 'react';
import { router } from '@inertiajs/react';
import { BadgeDollarSign, CalendarClock } from 'lucide-react';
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
import inventario from '@/routes/inventario';
import { BuscadorPersona } from '@/pages/inventario/asignaciones/components/form/BuscadorPersona';
import type { PersonaData } from '@/pages/inventario/asignaciones/types';
import type { Equipo } from '../../types';

const MAX_CUOTAS = 36;

const soles = (monto: number) =>
    new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: 'PEN',
    }).format(monto);

/** El mes siguiente, en formato YYYY-MM (el descuento suele empezar en la próxima planilla). */
function mesSiguiente(): string {
    const hoy = new Date();
    const siguiente = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 1);
    return `${siguiente.getFullYear()}-${String(siguiente.getMonth() + 1).padStart(2, '0')}`;
}

/** Mismo cálculo que VentaService::cronograma: cuotas iguales; el redondeo va en la última. */
function cronograma(precio: number, cuotas: number, mesInicio: string) {
    if (!(precio > 0) || !(cuotas >= 1) || !mesInicio) return [];
    const n = Math.min(MAX_CUOTAS, Math.floor(cuotas));
    const centavos = Math.round(precio * 100);
    const base = Math.floor(centavos / n);
    const [anio, mes] = mesInicio.split('-').map(Number);

    return Array.from({ length: n }, (_, i) => {
        const fecha = new Date(anio, mes - 1 + i, 1);
        const periodo = fecha.toLocaleDateString('es-PE', {
            month: 'long',
            year: 'numeric',
        });
        return {
            item: i + 1,
            periodo: periodo.charAt(0).toUpperCase() + periodo.slice(1),
            monto: (i === n - 1 ? centavos - base * (n - 1) : base) / 100,
        };
    });
}

export function VenderEquipoDialog({
    equipo,
    open,
    onOpenChange,
}: {
    equipo: Equipo;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    const [persona, setPersona] = useState<PersonaData | null>(null);
    const [precio, setPrecio] = useState('');
    const [cuotas, setCuotas] = useState('1');
    const [mesInicio, setMesInicio] = useState(mesSiguiente);
    const [observaciones, setObservaciones] = useState('');
    const [enviando, setEnviando] = useState(false);
    const [errores, setErrores] = useState<Record<string, string>>({});

    const cuotasCalculadas = useMemo(
        () => cronograma(Number(precio), Number(cuotas), mesInicio),
        [precio, cuotas, mesInicio],
    );
    const listo =
        persona &&
        Number(precio) > 0 &&
        Number(cuotas) >= 1 &&
        Number(cuotas) <= MAX_CUOTAS &&
        mesInicio;

    const vender = () => {
        if (!persona || !listo) return;
        setEnviando(true);
        router.post(
            inventario.equipos.vender.url(equipo.etiqueta),
            {
                persona_id: persona.id,
                precio,
                cuotas,
                mes_inicio: mesInicio,
                observaciones,
            },
            {
                preserveScroll: true,
                onError: (e) => setErrores(e),
                onFinish: () => setEnviando(false),
            },
        );
    };

    const modelo = [equipo.fabricante?.nombre, equipo.modelo?.nombre]
        .filter(Boolean)
        .join(' ');

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <BadgeDollarSign className="size-5 text-primary" />{' '}
                        Vender {equipo.etiqueta}
                    </DialogTitle>
                    <DialogDescription>
                        {modelo || 'Equipo'} · El equipo queda reservado hasta
                        que el comprador firme el acta de venta; recién entonces
                        pasa a inactivo.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <div className="space-y-4">
                        <div className="space-y-1.5">
                            <BuscadorPersona
                                onPersonaEncontrada={setPersona}
                                onAsignacionActiva={() => {}}
                                verificarAsignacion={false}
                            />
                            {errores.persona_id && (
                                <p className="text-xs text-red-500">
                                    {errores.persona_id}
                                </p>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1.5">
                                <Label htmlFor="precio" className="required">
                                    Precio de venta (S/)
                                </Label>
                                <Input
                                    id="precio"
                                    type="number"
                                    min={1}
                                    step="0.01"
                                    inputMode="decimal"
                                    value={precio}
                                    onChange={(e) => setPrecio(e.target.value)}
                                    placeholder="0.00"
                                />
                                {errores.precio && (
                                    <p className="text-xs text-red-500">
                                        {errores.precio}
                                    </p>
                                )}
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="cuotas" className="required">
                                    Número de cuotas
                                </Label>
                                <Input
                                    id="cuotas"
                                    type="number"
                                    min={1}
                                    max={MAX_CUOTAS}
                                    step={1}
                                    value={cuotas}
                                    onChange={(e) => setCuotas(e.target.value)}
                                />
                                {errores.cuotas && (
                                    <p className="text-xs text-red-500">
                                        {errores.cuotas}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="mes_inicio" className="required">
                                Primer descuento en planilla
                            </Label>
                            <Input
                                id="mes_inicio"
                                type="month"
                                value={mesInicio}
                                onChange={(e) => setMesInicio(e.target.value)}
                            />
                            {errores.mes_inicio && (
                                <p className="text-xs text-red-500">
                                    {errores.mes_inicio}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="observaciones">Observaciones</Label>
                            <Textarea
                                id="observaciones"
                                rows={3}
                                value={observaciones}
                                onChange={(e) =>
                                    setObservaciones(e.target.value)
                                }
                                placeholder="Estado del equipo, accesorios que se incluyen…"
                            />
                        </div>
                    </div>

                    {/* Cronograma de descuento: lo mismo que saldrá en el acta */}
                    <div className="space-y-2">
                        <p className="flex items-center gap-1.5 text-sm font-semibold">
                            <CalendarClock className="size-4 text-muted-foreground" />{' '}
                            Cronograma de descuento
                        </p>
                        {cuotasCalculadas.length === 0 ? (
                            <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                                Ingresa el precio y las cuotas para ver el
                                cronograma.
                            </p>
                        ) : (
                            <div className="max-h-80 overflow-y-auto rounded-lg border">
                                <table className="w-full text-sm">
                                    <thead className="sticky top-0 bg-muted text-xs text-muted-foreground">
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
                                        {cuotasCalculadas.map((c) => (
                                            <tr key={c.item}>
                                                <td className="px-3 py-1.5 tabular-nums">
                                                    {c.item}
                                                </td>
                                                <td className="px-3 py-1.5">
                                                    {c.periodo}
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
                                                    cuotasCalculadas.reduce(
                                                        (t, c) => t + c.monto,
                                                        0,
                                                    ),
                                                )}
                                            </td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        )}
                    </div>
                </div>

                <DialogFooter>
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={enviando}
                    >
                        Cancelar
                    </Button>
                    <Button onClick={vender} disabled={!listo || enviando}>
                        <BadgeDollarSign className="mr-1.5 size-4" />
                        {enviando ? 'Registrando…' : 'Registrar venta'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
