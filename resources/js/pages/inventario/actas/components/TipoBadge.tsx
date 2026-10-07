// resources/js/pages/inventario/actas/components/TipoBadge.tsx
import { Badge } from '@/components/ui/badge';
import { ArrowDownToLine, ArrowUpFromLine, BadgeDollarSign } from 'lucide-react';
import { TipoDocumento } from '../types/types';

interface Props {
    tipo: TipoDocumento;
}

const CONFIG: Record<
    TipoDocumento,
    { icon: typeof ArrowUpFromLine; className: string; label: string }
> = {
    ENTREGA: {
        icon: ArrowUpFromLine,
        className: 'bg-blue-100 text-blue-700 border-blue-200',
        label: 'Entrega',
    },
    DEVOLUCION: {
        icon: ArrowDownToLine,
        className: 'bg-purple-100 text-purple-700 border-purple-200',
        label: 'Devolución',
    },
    VENTA: {
        icon: BadgeDollarSign,
        className: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        label: 'Venta',
    },
};

export function TipoBadge({ tipo }: Props) {
    const { icon: Icon, className, label } = CONFIG[tipo];

    return (
        <Badge variant="outline" className={`${className} gap-1`}>
            <Icon className="h-3 w-3" />
            {label}
        </Badge>
    );
}