// resources/js/pages/inventario/actas/components/ActaCard.tsx
import { FileText, ChevronRight } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import inventario from '@/routes/inventario';
import { Acta } from '../types/types';
import { EstadoBadge } from './EstadoBadge';
import { TipoBadge } from './TipoBadge';

interface Props {
    acta: Acta;
}

export function ActaCard({ acta }: Props) {
    const equipo = acta.snapshot_datos?.equipo;
    const etiqueta = equipo?.etiqueta ?? '—';
    const fabricante = equipo?.fabricante;
    const modelo = equipo?.modelo;

    return (
        <div className="flex flex-col gap-3">
            {/* Encabezado */}
            <div className="flex items-start gap-3">
                <div className="flex-shrink-0 p-2 rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                        <h4 className="font-mono font-semibold text-sm truncate">
                            {acta.codigo_documento}
                        </h4>
                        <EstadoBadge estado={acta.estado_aprobacion} />
                    </div>

                    <p className="text-xs text-muted-foreground truncate mt-0.5">
                        {etiqueta}
                        {fabricante?.nombre && ` · ${fabricante.nombre}`}
                        {modelo?.nombre && ` ${modelo.nombre}`}
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                        <TipoBadge tipo={acta.tipo_documento} />
                        <span className="text-xs text-muted-foreground">
                            v{acta.version}
                        </span>
                    </div>
                </div>
            </div>

            {/* Acción */}
            <Link href={inventario.actas.show(acta.id)}>
                <Button variant="outline" size="sm" className="w-full">
                    Ver detalle
                    <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
            </Link>
        </div>
    );
}