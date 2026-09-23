// resources/js/pages/inventario/equipos/show/components/ShowHeader.tsx
import { useState } from 'react';
import { Link } from '@inertiajs/react';
import inventario from '@/routes/inventario';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit, Printer, UserCheck } from 'lucide-react';
import { usePermissions } from '@/hooks/use-permissions';
import { cn } from '@/lib/utils';
import { Equipo } from '../../types';
import { ESTADO_EQUIPO_VARIANT, labelEstadoEquipo } from '../../components/constants/estado-equipo';
import { ImprimirEtiquetasDialog } from '../../components/etiquetas/ImprimirEtiquetasDialog';

interface ShowHeaderProps {
    equipo: Equipo;
}

const formatFecha = (fecha: string | null | undefined) =>
    fecha ? new Date(fecha).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }) : '-';

export default function ShowHeader({ equipo }: ShowHeaderProps) {
    const { can } = usePermissions();
    const [etiquetaOpen, setEtiquetaOpen] = useState(false);

    const descripcion = [equipo.fabricante?.nombre, equipo.modelo?.nombre].filter(Boolean).join(' ') || 'Sin modelo';
    const asignacion = equipo.asignacion_actual;
    const persona = asignacion?.persona;

    return (
        <div className="flex flex-wrap items-start justify-between gap-3 pb-1">
            <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                    <h1 className="truncate text-xl font-bold" title={equipo.etiqueta}>
                        {equipo.etiqueta}
                    </h1>
                    <Badge
                        variant="outline"
                        className={cn('shrink-0 font-medium', ESTADO_EQUIPO_VARIANT[equipo.estado] ?? 'bg-gray-100 text-gray-600')}
                    >
                        {labelEstadoEquipo(equipo.estado)}
                    </Badge>
                </div>
                <p className="truncate text-sm text-muted-foreground">
                    {equipo.tipo_activo?.nombre ?? 'Sin tipo'} · {descripcion}
                </p>
                {persona && (
                    <p className="flex items-center gap-1.5 text-sm">
                        <UserCheck className="h-3.5 w-3.5 text-primary" />
                        <span className="font-medium">{`${persona.nombres} ${persona.apellidos}`}</span>
                        <span className="text-muted-foreground">desde {formatFecha(asignacion.fecha_asignacion)}</span>
                    </p>
                )}
                <p className="text-xs text-muted-foreground">
                    Registrado por @{equipo.creador?.name ?? 'Sistema'} el {formatFecha(equipo.created_at)}
                    {' · '}
                    Actualizado por @{equipo.actualizador?.name ?? 'Sistema'} el {formatFecha(equipo.updated_at)}
                </p>
            </div>

            <div className="flex shrink-0 gap-2">
                <Button size="sm" variant="outline" className="h-8" onClick={() => setEtiquetaOpen(true)}>
                    <Printer className="mr-1.5 h-3.5 w-3.5" />
                    Imprimir etiqueta
                </Button>
                {can('inventario.equipos.editar') && (
                    <Link href={inventario.equipos.edit(equipo.etiqueta)}>
                        <Button size="sm" className="h-8">
                            <Edit className="mr-1.5 h-3.5 w-3.5" />
                            Editar
                        </Button>
                    </Link>
                )}
            </div>

            {etiquetaOpen && (
                <ImprimirEtiquetasDialog open onOpenChange={setEtiquetaOpen} query={{ equipos: equipo.etiqueta }} />
            )}
        </div>
    );
}
