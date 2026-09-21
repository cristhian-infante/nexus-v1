// resources/js/pages/dashboard/components/show/EspecificacionesTecnicas.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cpu } from 'lucide-react';
import type { Equipo } from '../../types';

interface EspecificacionesTecnicasProps {
    equipo: Equipo;
}

export function EspecificacionesTecnicas({ equipo }: EspecificacionesTecnicasProps) {
    const modelo = equipo.modelo;
    
    const items = [
        { label: 'CPU', value: modelo?.cpu || '-' },
        { label: 'RAM', value: modelo?.ram_gb ? `${modelo.ram_gb} GB` : '-' },
        { label: 'Disco Duro', value: modelo?.disco_duro_gb ? `${modelo.disco_duro_gb} GB` : '-' },
        { label: 'SSD', value: modelo?.ssd_gb ? `${modelo.ssd_gb} GB` : '-' },
        { label: 'GPU', value: modelo?.gpu || '-' },
        { label: 'Motherboard', value: modelo?.motherboard || '-' },
        { label: 'Sistema Operativo', value: equipo.sistema_operativo?.nombre_mostrar || '-' },
        { label: 'Antivirus', value: equipo.antivirus?.nombre ? `${equipo.antivirus.nombre} v${equipo.antivirus.version || ''}` : '-' },
    ];

    return (
        <Card className="shadow-sm">
            <CardHeader className="pb-1.5">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                    <Cpu className="h-4 w-4 text-muted-foreground" />
                    Especificaciones Técnicas
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
                <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
                    {items.map((item) => (
                        <div key={item.label} className="flex flex-col py-0.5">
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                                {item.label}
                            </span>
                            <span className="text-sm font-medium text-foreground truncate">
                                {item.value}
                            </span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}