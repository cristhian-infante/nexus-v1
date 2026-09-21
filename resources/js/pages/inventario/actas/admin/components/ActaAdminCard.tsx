// resources/js/pages/inventario/actas/admin/components/ActaAdminCard.tsx
import { FileText, ChevronRight } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import actasRoutes from '@/routes/inventario/actas';
import { Acta } from '../../types/types';
import { EstadoBadge } from '../../components/EstadoBadge';
import { TipoBadge } from '../../components/TipoBadge';

interface Props {
    acta: Acta;
}

export function ActaAdminCard({ acta }: Props) {
    const equipo = acta.snapshot_datos?.equipo;
    const persona = acta.snapshot_datos?.persona;

    return (
        <div className="flex flex-col gap-3">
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
                        {equipo?.etiqueta} · {equipo?.fabricante?.nombre}
                    </p>

                    {persona && (
                        <p className="text-xs text-muted-foreground truncate mt-0.5">
                            {persona.nombres} {persona.apellidos}
                        </p>
                    )}

                    <div className="flex items-center gap-2 mt-2">
                        <TipoBadge tipo={acta.tipo_documento} />
                        <span className="text-xs text-muted-foreground">
                            v{acta.version}
                        </span>
                    </div>
                </div>
            </div>

            <Link href={actasRoutes.show(acta.id)}>
                <Button variant="outline" size="sm" className="w-full">
                    Ver detalle
                    <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
            </Link>
        </div>
    );
}