// resources/js/pages/inventario/actas/components/ActaEmptyState.tsx
import { FileText } from 'lucide-react';
import { EstadoAprobacion } from '../types/types';

interface Props {
    estado: EstadoAprobacion;
}

const MENSAJES: Record<EstadoAprobacion, { titulo: string; descripcion: string }> = {
    PENDIENTE: {
        titulo: 'No tienes actas pendientes',
        descripcion: 'Cuando te asignen un equipo, aparecerá aquí para que firmes.',
    },
    APROBADO: {
        titulo: 'No hay actas aprobadas',
        descripcion: 'Las actas que apruebes aparecerán en esta sección.',
    },
    RECHAZADO: {
        titulo: 'No hay actas rechazadas',
        descripcion: 'Las actas que rechaces aparecerán aquí con su motivo.',
    },
};

export function ActaEmptyState({ estado }: Props) {
    const { titulo, descripcion } = MENSAJES[estado];

    return (
        <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
            <div className="p-4 rounded-full bg-muted mb-4">
                <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-lg mb-1">{titulo}</h3>
            <p className="text-sm text-muted-foreground max-w-sm">{descripcion}</p>
        </div>
    );
}