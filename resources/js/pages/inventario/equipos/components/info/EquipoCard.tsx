// resources/js/pages/inventario/equipos/components/EquipoCard.tsx
import { Link } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Monitor, Server, MapPin } from 'lucide-react';
import inventario from '@/routes/inventario';
import ActionMenu from '../datatable/ActionMenu';
import { Equipo } from '../../types';

const ESTADO_VARIANT: Record<string, string> = {
    DISPONIBLE: 'bg-emerald-100 text-emerald-700',
    ASIGNADO: 'bg-blue-100 text-blue-700',
    RESERVADO: 'bg-amber-100 text-amber-700',
    INOPERATIVO: 'bg-red-100 text-red-700',
    MANTENIMIENTO: 'bg-purple-100 text-purple-700',
    INACTIVO: 'bg-gray-100 text-gray-600',
    BAJA: 'bg-gray-200 text-gray-500',
};

export const renderEquipoCard = (equipo: Equipo) => (
    <div className="flex items-start gap-3">
        <div className="p-2 rounded-full bg-primary/10 flex-shrink-0">
            <Monitor className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
                <h4 className="font-semibold text-base truncate">{equipo.etiqueta}</h4>
                <Badge className={`${ESTADO_VARIANT[equipo.estado] ?? 'bg-gray-100 text-gray-600'} flex-shrink-0`} variant="outline">
                    {equipo.estado}
                </Badge>
                <ActionMenu equipo={equipo} />
            </div>
            <p className="text-sm text-muted-foreground truncate flex items-center gap-1 mt-0.5">
                <Server className="h-3 w-3 flex-shrink-0" />
                {equipo.tipo_activo?.nombre ?? '-'} • {equipo.fabricante?.nombre ?? '-'}
            </p>
            <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {equipo.sede?.nombre ?? '-'}
                </span>
                <span>•</span>
                <span className="truncate">{equipo.numero_serie ?? 'Sin serie'}</span>
            </div>
        </div>
    </div>
);

export const mobileExpandContent = (equipo: Equipo) => (
    <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
            <div className="bg-muted/30 rounded-lg p-3">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Creado por</p>
                <p className="font-medium text-sm mt-0.5">@{equipo.creador?.name || 'Sistema'}</p>
            </div>
            <div className="bg-muted/30 rounded-lg p-3">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Actualizado por</p>
                <p className="font-medium text-sm mt-0.5">@{equipo.actualizador?.name || 'Sistema'}</p>
            </div>
            <div className="bg-muted/30 rounded-lg p-3">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Empresa</p>
                <p className="font-medium text-sm mt-0.5">{equipo.empresa?.razon_social ?? '-'}</p>
            </div>
            <div className="bg-muted/30 rounded-lg p-3">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Modelo</p>
                <p className="font-medium text-sm mt-0.5">{equipo.modelo?.nombre ?? '-'}</p>
            </div>
            <div className="bg-muted/30 rounded-lg p-3 col-span-2">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Creado el</p>
                <p className="font-medium text-sm mt-0.5">{new Date(equipo.created_at).toLocaleString('es-PE')}</p>
            </div>
        </div>
        <div className="flex gap-2 pt-2 border-t">
            <Button asChild variant="outline" size="sm" className="flex-1">
                <Link href={inventario.equipos.show(equipo.etiqueta)}>
                    Ver detalle
                </Link>
            </Button>
        </div>
    </div>
);