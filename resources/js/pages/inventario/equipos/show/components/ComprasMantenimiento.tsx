// resources/js/pages/inventario/equipos/components/show/ComprasMantenimiento.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingBag, Wrench, ShieldCheck, CalendarClock, AlertTriangle } from 'lucide-react';
import { Equipo } from '../../types';

interface ComprasMantenimientoProps {
    equipo: Equipo;
}

const formatDate = (date: string | null | undefined) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('es-PE', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

const formatCurrency = (value: number | string | null | undefined, currency: string) => {
    if (!value) return '-';
    const numericValue = typeof value === 'string' ? parseFloat(value) : value;
    return new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: currency === 'PEN' ? 'PEN' : 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(numericValue);
};

export default function ComprasMantenimiento({ equipo }: ComprasMantenimientoProps) {
    const itemCompra = equipo.item_compra?.[0];
    const compra = itemCompra?.compra;
    const mantenimiento = equipo.mantenimientos?.[0];

    const items = [
        { label: 'N° Compra', value: compra?.numero_compra || '-' },
        { label: 'Fecha de Compra', value: formatDate(compra?.fecha_compra) },
        { label: 'Orden de Compra', value: compra?.orden_compra || '-' },
        { label: 'Factura', value: compra?.factura_numero || '-' },
        { label: 'Precio Compra (S/)', value: formatCurrency(itemCompra?.precio_compra_soles, 'PEN') },
        { label: 'Precio Compra ($)', value: formatCurrency(itemCompra?.precio_compra_dolares, 'USD') },
        { label: 'Precio Alquiler (S/)', value: formatCurrency(itemCompra?.precio_alquiler_soles, 'PEN') },
        { label: 'Precio Alquiler ($)', value: formatCurrency(itemCompra?.precio_alquiler_dolares, 'USD') },
        { label: 'Garantía (meses)', value: itemCompra?.garantia_meses ?? '-' },
    ];

    return (
        <Card className="shadow-sm border flex flex-col h-full">
            <CardHeader className="pb-1.5 bg-muted/30 rounded-t-lg">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                    <ShoppingBag className="h-4 w-4 text-primary" />
                    Compra y Mantenimiento
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-3 flex-1 flex flex-col">
                {/* Datos de Compra */}
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-1">
                    {items.map((item) => (
                        <div key={item.label} className="flex flex-col py-1 border-b border-border last:border-0">
                            <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                                {item.label}
                            </span>
                            <span className="text-sm font-medium text-foreground truncate">
                                {item.value}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Mini-panel de Estado / Alertas */}
                <div className="mt-4 pt-4 border-t border-border grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="bg-primary/5 border border-primary/20 p-3 rounded-md flex flex-col justify-center">
                        <div className="flex items-center gap-1.5 mb-1">
                            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">
                                Garantía
                            </span>
                        </div>
                        <span className="text-sm font-bold text-foreground">
                            {itemCompra?.garantia_meses ? `${itemCompra.garantia_meses} meses` : 'No registrada'}
                        </span>
                    </div>

                    <div className="bg-muted/40 border border-border p-3 rounded-md flex flex-col justify-center">
                        <div className="flex items-center gap-1.5 mb-1">
                            <CalendarClock className="h-3.5 w-3.5 text-muted-foreground" />
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">
                                Último Mtto
                            </span>
                        </div>
                        <span className="text-sm font-bold text-foreground">
                            {formatDate(mantenimiento?.fecha_mantenimiento)}
                        </span>
                    </div>

                    <div className="bg-amber-500/10 border border-amber-500/20 p-3 rounded-md flex flex-col justify-center">
                        <div className="flex items-center gap-1.5 mb-1">
                            <AlertTriangle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">
                                Próximo Mtto
                            </span>
                        </div>
                        <span className="text-sm font-bold text-foreground">
                            {formatDate(mantenimiento?.proximo_mantenimiento)}
                        </span>
                    </div>
                </div>

                {/* Detalle del último mantenimiento */}
                <div className="mt-4 pt-3 border-t border-border">
                    <div className="flex items-center gap-2 mb-2">
                        <Wrench className="h-3.5 w-3.5 text-primary" />
                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                            Último Mantenimiento
                        </span>
                    </div>

                    {mantenimiento ? (
                        <div className="bg-primary/5 p-3 rounded-md border border-primary/20">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                                        Fecha
                                    </span>
                                    <span className="text-xs font-medium text-foreground">
                                        {formatDate(mantenimiento.fecha_mantenimiento)}
                                    </span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                                        Tipo
                                    </span>
                                    <span className="text-xs font-medium text-primary">
                                        {mantenimiento.tipo}
                                    </span>
                                </div>
                                <div className="flex flex-col col-span-2 mt-1">
                                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                                        Descripción
                                    </span>
                                    <span className="text-xs text-foreground">
                                        {mantenimiento.descripcion}
                                    </span>
                                </div>
                                {mantenimiento.acciones_realizadas && (
                                    <div className="flex flex-col col-span-2 mt-1">
                                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                                            Acciones realizadas
                                        </span>
                                        <span className="text-xs text-foreground">
                                            {mantenimiento.acciones_realizadas}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <p className="text-xs text-muted-foreground bg-muted/40 p-2 rounded border border-border">
                            No se han registrado mantenimientos para este equipo.
                        </p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}