// resources/js/pages/inventario/equipos/show/components/InformacionGeneral.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Monitor, Smartphone, Printer, Server, Laptop,
    Building2, MapPin, Barcode, Palette, Factory, Package, Globe,
} from 'lucide-react';
import ToggleSi from '@/components/ui/ToggleSi';
import { Equipo } from '../../types';

interface InformacionGeneralProps {
    equipo: Equipo;
}

const getTipoIcon = (tipo: string) => {
    const t = tipo?.toLowerCase() || '';
    if (t.includes('smartphone') || t.includes('telefono') || t.includes('celular')) return Smartphone;
    if (t.includes('laptop') || t.includes('notebook') || t.includes('portatil')) return Laptop;
    if (t.includes('impresora') || t.includes('printer')) return Printer;
    if (t.includes('servidor') || t.includes('server')) return Server;
    return Monitor;
};

function Fila({ label, value, icon: Icon }: { label: string; value: React.ReactNode; icon: React.ComponentType<{ className?: string }> }) {
    return (
        <div className="flex items-start border-b border-border py-1.5 last:border-0">
            <div className="flex w-32 shrink-0 items-center gap-1.5">
                <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
            </div>
            <div className="flex-1 break-all text-xs font-medium text-foreground">{value || '-'}</div>
        </div>
    );
}

export default function InformacionGeneral({ equipo }: InformacionGeneralProps) {
    const IconoTipo = getTipoIcon(equipo.tipo_activo?.nombre || '');

    // La etiqueta ya se muestra en la cabecera
    const columnaIzquierda = [
        { label: 'Número de serie', value: equipo.numero_serie, icon: Barcode },
        { label: 'Tipo de activo', value: equipo.tipo_activo?.nombre, icon: Package },
        { label: 'Fabricante', value: equipo.fabricante?.nombre, icon: Factory },
        { label: 'Modelo', value: equipo.modelo?.nombre, icon: Package },
    ];
    const columnaDerecha = [
        { label: 'Empresa', value: equipo.empresa?.razon_social, icon: Building2 },
        { label: 'Sede', value: equipo.sede?.nombre, icon: MapPin },
        { label: 'Color', value: equipo.color, icon: Palette },
    ];

    return (
        <Card className="border border-border shadow-sm">
            <CardHeader className="rounded-t-lg bg-muted/30 pb-1.5">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <IconoTipo className="h-4 w-4 text-primary" />
                    Información General
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-3">
                <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
                    <div className="space-y-0.5">
                        {columnaIzquierda.map((item) => <Fila key={item.label} {...item} />)}
                    </div>
                    <div className="space-y-0.5">
                        {columnaDerecha.map((item) => <Fila key={item.label} {...item} />)}
                    </div>
                </div>

                {/* Active Directory: activo si el equipo tiene dominio */}
                <div className="mt-3 border-t border-border pt-2">
                    <div className="flex items-center justify-between py-1.5">
                        <div className="flex items-center gap-1.5">
                            <Globe className="h-3.5 w-3.5 text-muted-foreground" />
                            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                                Active Directory
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            {equipo.dominio && <span className="text-xs font-medium">{equipo.dominio}</span>}
                            <ToggleSi value={!!equipo.dominio} />
                        </div>
                    </div>
                </div>

                {equipo.notas_condicion && (
                    <div className="mt-2 border-t border-border pt-2">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Notas</p>
                        <p className="mt-0.5 rounded bg-muted/40 p-1.5 text-xs text-foreground">{equipo.notas_condicion}</p>
                    </div>
                )}

                {equipo.motivo_baja && (
                    <div className="mt-2 border-t border-border pt-2">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Motivo de baja</p>
                        <p className="mt-0.5 rounded bg-red-500/10 p-1.5 text-xs text-red-700 dark:text-red-400">{equipo.motivo_baja}</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
