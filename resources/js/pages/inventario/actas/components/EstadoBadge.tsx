// resources/js/pages/inventario/actas/components/EstadoBadge.tsx
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { EstadoAprobacion } from '../types/types';

interface Props {
    estado: EstadoAprobacion;
}

const CONFIG: Record<
    EstadoAprobacion,
    { icon: typeof Clock; className: string; label: string }
> = {
    PENDIENTE: {
        icon: Clock,
        className: 'bg-amber-100 text-amber-700 border-amber-200',
        label: 'Pendiente',
    },
    APROBADO: {
        icon: CheckCircle2,
        className: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        label: 'Aprobado',
    },
    RECHAZADO: {
        icon: XCircle,
        className: 'bg-red-100 text-red-700 border-red-200',
        label: 'Rechazado',
    },
};

export function EstadoBadge({ estado }: Props) {
    const { icon: Icon, className, label } = CONFIG[estado];

    return (
        <Badge variant="outline" className={`${className} gap-1`}>
            <Icon className="h-3 w-3" />
            {label}
        </Badge>
    );
}