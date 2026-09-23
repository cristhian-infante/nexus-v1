// resources/js/pages/inventario/equipos/show/components/ComprasMantenimiento.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingBag, Wrench, ShieldCheck, CalendarClock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Equipo } from '../../types';
import { MODALIDAD_ADQUISICION_VARIANT } from '../../components/constants/estado-equipo';

interface ComprasMantenimientoProps {
    equipo: Equipo;
}

const formatDate = (date: string | null | undefined) =>
    date ? new Date(date).toLocaleDateString('es-PE', { year: 'numeric', month: 'short', day: 'numeric' }) : '-';

const formatCurrency = (value: string | number | null | undefined, moneda: 'PEN' | 'USD') => {
    if (value === null || value === undefined || value === '') return null;
    const numero = typeof value === 'string' ? parseFloat(value) : value;
    if (Number.isNaN(numero)) return null;
    return new Intl.NumberFormat('es-PE', { style: 'currency', currency: moneda }).format(numero);
};

function Dato({ label, value, className }: { label: string; value: React.ReactNode; className?: string }) {
    return (
        <div className={cn('flex flex-col border-b border-border py-1', className)}>
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
            <span className="truncate text-sm font-medium text-foreground">{value || '-'}</span>
        </div>
    );
}

export default function ComprasMantenimiento({ equipo }: ComprasMantenimientoProps) {
    // El controlador los envía ordenados del más reciente al más antiguo
    const item = equipo.item_compra?.[0];
    const compra = item?.compra;
    const mantenimiento = equipo.mantenimientos?.[0];
    const esAlquiler = compra?.tipo_compra === 'ALQUILER';

    // Precio según modalidad y moneda de la compra (con respaldo en la otra moneda)
    const precio = (() => {
        if (!item || !compra) return null;
        const [soles, dolares] = esAlquiler
            ? [item.precio_alquiler_soles, item.precio_alquiler_dolares]
            : [item.precio_compra_soles, item.precio_compra_dolares];
        return compra.moneda === 'USD'
            ? formatCurrency(dolares, 'USD') ?? formatCurrency(soles, 'PEN')
            : formatCurrency(soles, 'PEN') ?? formatCurrency(dolares, 'USD');
    })();

    // Garantía: fecha de compra + meses
    const garantia = (() => {
        if (!compra?.fecha_compra || !item?.garantia_meses) return null;
        const vence = new Date(compra.fecha_compra);
        vence.setMonth(vence.getMonth() + item.garantia_meses);
        return { vence, vigente: vence >= new Date() };
    })();

    // No hay pantalla que registre en la tabla mantenimientos; el dato habitual es equipos.ultimo_mantenimiento
    const ultimoMantenimiento = mantenimiento?.fecha_mantenimiento ?? equipo.ultimo_mantenimiento;

    return (
        <Card className="flex h-full flex-col border shadow-sm">
            <CardHeader className="rounded-t-lg bg-muted/30 pb-1.5">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                    <ShoppingBag className="h-4 w-4 text-primary" />
                    Adquisición y mantenimiento
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-4 pt-3">
                {/* Adquisición */}
                {compra ? (
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                        <Dato
                            label="Modalidad"
                            value={
                                <Badge variant="outline" className={MODALIDAD_ADQUISICION_VARIANT[compra.tipo_compra]}>
                                    {esAlquiler ? 'Alquiler' : 'Compra'}
                                </Badge>
                            }
                        />
                        <Dato label="N° documento" value={compra.numero_documento} />
                        <Dato label={esAlquiler ? 'Fecha de alquiler' : 'Fecha de compra'} value={formatDate(compra.fecha_compra)} />
                        <Dato label="Proveedor" value={compra.proveedor} />
                        <Dato label={esAlquiler ? 'Precio de alquiler' : 'Precio de compra'} value={precio} />
                        {item?.observaciones && <Dato label="Observaciones" value={item.observaciones} className="col-span-2" />}
                    </div>
                ) : (
                    <p className="rounded border border-border bg-muted/40 p-2 text-xs text-muted-foreground">
                        Este equipo no está vinculado a ninguna compra ni alquiler.
                    </p>
                )}

                {/* Resumen: garantía y mantenimiento */}
                <div className="grid grid-cols-1 gap-3 border-t border-border pt-4 sm:grid-cols-2">
                    <div className="flex flex-col justify-center rounded-md border border-primary/20 bg-primary/5 p-3">
                        <div className="mb-1 flex items-center gap-1.5">
                            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Garantía</span>
                        </div>
                        {garantia ? (
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-bold">Hasta {formatDate(garantia.vence.toISOString())}</span>
                                <Badge
                                    variant="outline"
                                    className={garantia.vigente ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}
                                >
                                    {garantia.vigente ? 'Vigente' : 'Vencida'}
                                </Badge>
                            </div>
                        ) : (
                            <span className="text-sm font-bold text-muted-foreground">No registrada</span>
                        )}
                        {item?.garantia_meses && (
                            <span className="text-xs text-muted-foreground">{item.garantia_meses} meses</span>
                        )}
                    </div>

                    <div className="flex flex-col justify-center rounded-md border border-border bg-muted/40 p-3">
                        <div className="mb-1 flex items-center gap-1.5">
                            <CalendarClock className="h-3.5 w-3.5 text-muted-foreground" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                Último mantenimiento
                            </span>
                        </div>
                        <span className="text-sm font-bold">{formatDate(ultimoMantenimiento)}</span>
                        {mantenimiento?.proximo_mantenimiento && (
                            <span className="text-xs text-muted-foreground">
                                Próximo: {formatDate(mantenimiento.proximo_mantenimiento)}
                            </span>
                        )}
                    </div>
                </div>

                {/* Detalle, solo si hay un mantenimiento registrado con descripción */}
                {mantenimiento && (mantenimiento.descripcion || mantenimiento.acciones_realizadas) && (
                    <div className="rounded-md border border-primary/20 bg-primary/5 p-3">
                        <div className="mb-1 flex items-center gap-2">
                            <Wrench className="h-3.5 w-3.5 text-primary" />
                            <span className="text-xs font-medium text-primary">{mantenimiento.tipo}</span>
                        </div>
                        {mantenimiento.descripcion && <p className="text-xs">{mantenimiento.descripcion}</p>}
                        {mantenimiento.acciones_realizadas && (
                            <p className="mt-1 text-xs text-muted-foreground">Acciones: {mantenimiento.acciones_realizadas}</p>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
