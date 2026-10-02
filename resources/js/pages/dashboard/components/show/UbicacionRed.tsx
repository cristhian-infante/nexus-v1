// resources/js/pages/dashboard/components/show/UbicacionRed.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { textoAccesoRemoto } from '@/pages/inventario/equipos/types';
import { Building2, Wifi, Globe } from 'lucide-react';
import type { Equipo } from '../../types';

interface UbicacionRedProps {
    equipo: Equipo;
}

export function UbicacionRed({ equipo }: UbicacionRedProps) {
    const items = [
        { label: 'Empresa', value: equipo.empresa?.razon_social || '-' },
        { label: 'Sede', value: equipo.sede?.nombre || '-' },
        { label: 'Localidad', value: equipo.sede?.localidad || '-' },
        { label: 'País', value: equipo.sede?.pais || '-' },
        { label: 'Dominio', value: equipo.dominio || '-' },
        { label: 'VPN', value: equipo.vpn || '-' },
        {
            label: 'Acceso remoto',
            value: equipo.accesos_remotos?.length ? equipo.accesos_remotos.map(textoAccesoRemoto).join('\n') : '-',
        },
    ];

    return (
        <Card className="shadow-sm">
            <CardHeader className="pb-1.5">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    Ubicación y Red
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
                <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
                    {items.map((item) => (
                        <div key={item.label} className="flex flex-col py-0.5">
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                                {item.label}
                            </span>
                            {/* Acceso remoto puede tener varias herramientas: una por línea */}
                            <span className={`text-sm font-medium text-foreground ${item.label === 'Acceso remoto' ? 'whitespace-pre-line break-all font-mono text-xs' : 'truncate'}`}>
                                {item.value}
                            </span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}