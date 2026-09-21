// resources/js/pages/dashboard/components/show/InformacionGeneral.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getTipoIcon } from '../../helpers';
import type { Equipo } from '../../types';

interface InformacionGeneralProps {
    equipo: Equipo;
}

export function InformacionGeneral({ equipo }: InformacionGeneralProps) {
    const items = [
        { label: 'Etiqueta', value: equipo.etiqueta },
        { label: 'Número de Serie', value: equipo.numero_serie || '-' },
        { label: 'Color', value: equipo.color || '-' },
        { label: 'Estado', value: equipo.estado },
        { label: 'Tipo de Activo', value: equipo.tipo_activo?.nombre || '-' },
        { label: 'Fabricante', value: equipo.fabricante?.nombre || '-' },
        { label: 'Modelo', value: equipo.modelo?.nombre || '-' },
        { label: 'Notas', value: equipo.notas_condicion || '-' },
    ];

    const Icon = getTipoIcon(equipo.tipo_activo?.nombre || '');

    return (
        <Card className="shadow-sm">
            <CardHeader className="pb-1.5">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                    Información General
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