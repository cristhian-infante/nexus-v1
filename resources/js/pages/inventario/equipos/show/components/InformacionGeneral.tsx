// resources/js/pages/inventario/equipos/components/show/InformacionGeneral.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Monitor, Smartphone, Printer, Server, Laptop,
    Building2, MapPin, Tag, Barcode, Palette, Factory, Package,
    CheckCircle2, Globe
} from 'lucide-react';
import ToggleSi from '@/components/ui/ToggleSi';
import { Equipo } from '../../types';

interface InformacionGeneralProps {
    equipo: Equipo;
}

const getTipoIcon = (tipo: string) => {
    const tipoLower = tipo?.toLowerCase() || '';
    if (tipoLower.includes('smartphone') || tipoLower.includes('telefono') || tipoLower.includes('celular')) {
        return <Smartphone className="h-4 w-4 text-primary" />;
    }
    if (tipoLower.includes('laptop') || tipoLower.includes('notebook') || tipoLower.includes('portatil')) {
        return <Laptop className="h-4 w-4 text-primary" />;
    }
    if (tipoLower.includes('pc') || tipoLower.includes('computador') || tipoLower.includes('desktop')) {
        return <Monitor className="h-4 w-4 text-primary" />;
    }
    if (tipoLower.includes('impresora') || tipoLower.includes('printer')) {
        return <Printer className="h-4 w-4 text-primary" />;
    }
    if (tipoLower.includes('servidor') || tipoLower.includes('server')) {
        return <Server className="h-4 w-4 text-primary" />;
    }
    return <Monitor className="h-4 w-4 text-primary" />;
};

export default function InformacionGeneral({ equipo }: InformacionGeneralProps) {
    // El dominio viene directamente del equipo
    const dominio = equipo.dominio || null;

    const items = [
        { label: 'Etiqueta', value: equipo.etiqueta, icon: Tag },
        { label: 'Número de Serie', value: equipo.numero_serie || '-', icon: Barcode },
        { label: 'Color', value: equipo.color || '-', icon: Palette },
        { label: 'Tipo de Activo', value: equipo.tipo_activo?.nombre || '-', icon: Package },
        { label: 'Fabricante', value: equipo.fabricante?.nombre || '-', icon: Factory },
        { label: 'Modelo', value: equipo.modelo?.nombre || '-', icon: Package },
        { label: 'Empresa', value: equipo.empresa?.razon_social || '-', icon: Building2 },
        { label: 'Sede', value: equipo.sede?.nombre || '-', icon: MapPin },
    ];

    if (equipo.motivo_baja) {
        items.push({ label: 'Motivo de Baja', value: equipo.motivo_baja, icon: Package });
    }

    return (
        <Card className="shadow-sm border border-border">
            <CardHeader className="pb-1.5 bg-muted/30 to-transparent rounded-t-lg">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    {getTipoIcon(equipo.tipo_activo?.nombre || '')}
                    Información General
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-3">
                {/* Diseño horizontal de dos columnas */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                    {/* Columna izquierda */}
                    <div className="space-y-0.5">
                        {items.slice(0, 4).map((item) => (
                            <div key={item.label} className="flex items-start py-1.5 border-b border-gray-100 last:border-0">
                                <div className="w-32 flex-shrink-0 flex items-center gap-1.5">
                                    {item.icon && <item.icon className="h-3.5 w-3.5 text-gray-400" />}
                                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{item.label}</span>
                                </div>
                                <div className="flex-1 text-xs text-foreground font-medium break-all">
                                    {item.value || <span className="text-gray-400">-</span>}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Columna derecha */}
                    <div className="space-y-0.5">
                        {items.slice(4, 9).map((item) => (
                            <div key={item.label} className="flex items-start py-1.5 border-b border-gray-100 last:border-0">
                                <div className="w-32 flex-shrink-0 flex items-center gap-1.5">
                                    {item.icon && <item.icon className="h-3.5 w-3.5 text-gray-400" />}
                                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{item.label}</span>
                                </div>
                                <div className="flex-1 text-xs text-foreground font-medium break-all">
                                    {item.value || <span className="text-gray-400">-</span>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Active Directory */}
                <div className="mt-3 pt-2 border-t border-border">
                    {/* Fila del Active Directory con el switch */}
                    <div className="flex items-center justify-between py-1.5 border-b border-gray-100">
                        <div className="flex items-center gap-1.5">
                            <Globe className="h-3.5 w-3.5 text-gray-400" />
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                                Active Directory
                            </span>
                        </div>
                        {/* Switch activado SOLO si tiene dominio */}
                        <ToggleSi value={!!dominio} />
                    </div>

                    {/* Mostrar el dominio SOLO si existe */}
                    {dominio && (
                        <div className="flex items-center justify-between py-1.5 border-b border-gray-100">
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                                Dominio
                            </span>
                            <span className="text-xs text-foreground font-medium">
                                {dominio}
                            </span>
                        </div>
                    )}
                </div>
                {equipo.notas_condicion && (
                    <div className="mt-2 pt-2 border-t border-border">
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Notas</p>
                        <p className="text-xs mt-0.5 text-gray-700 bg-muted/40 p-1.5 rounded">
                            {equipo.notas_condicion}
                        </p>
                    </div>
                )}
                {equipo.motivo_baja && (
                    <div className="mt-2 pt-2 border-t border-border">
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Motivo de Baja</p>
                        <p className="text-xs mt-0.5 text-gray-700 bg-red-50 p-1.5 rounded">
                            {equipo.motivo_baja}
                        </p>
                    </div>
                )}

            </CardContent>
        </Card>
    );
}