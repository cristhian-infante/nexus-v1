// resources/js/pages/inventario/equipos/components/show/ShowHeader.tsx
import { Link } from '@inertiajs/react';
import inventario from '@/routes/inventario';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit } from 'lucide-react';
import { usePermissions } from '@/hooks/use-permissions';
import { cn } from '@/lib/utils';
import { Equipo } from '../../types';

interface ShowHeaderProps {
    equipo: Equipo;
}

// Estilos semánticos por estado. Se usan clases explícitas (no el `variant` genérico
// de Badge) porque solo hay 4 variantes disponibles y aquí necesitamos distinguir
// claramente 6 estados sin que dos terminen compartiendo el mismo color.
const ESTADO_STYLES: Record<string, string> = {
    DISPONIBLE: 'border-emerald-200 bg-emerald-100 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-400',
    ASIGNADO: 'border-blue-200 bg-blue-100 text-blue-700 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-400',
    RESERVADO: 'border-amber-200 bg-amber-100 text-amber-700 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-400',
    MANTENIMIENTO: 'border-orange-200 bg-orange-100 text-orange-700 dark:border-orange-900 dark:bg-orange-950 dark:text-orange-400',
    INOPERATIVO: 'border-red-200 bg-red-100 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-400',
    BAJA: 'border-zinc-300 bg-zinc-200 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400',
};

const DEFAULT_ESTADO_STYLE = 'border-border bg-muted text-muted-foreground';

function getEstadoStyle(estado: string): string {
    return ESTADO_STYLES[estado.toUpperCase()] ?? DEFAULT_ESTADO_STYLE;
}

function buildSubtitle(equipo: Equipo): string {
    const tipo = equipo.tipo_activo?.nombre || 'Sin tipo';
    const fabricanteModelo = [equipo.fabricante?.nombre, equipo.modelo?.nombre].filter(Boolean).join(' ') || 'Sin fabricante';
    return `${tipo} · ${fabricanteModelo}`;
}

export default function ShowHeader({ equipo }: ShowHeaderProps) {
    const { can } = usePermissions();

    return (
        <div className="flex flex-wrap items-start justify-between gap-3 pb-1">
            <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                    <h1 className="truncate text-xl font-bold" title={equipo.etiqueta}>
                        {equipo.etiqueta}
                    </h1>
                    <Badge variant="outline" className={cn('shrink-0 font-medium', getEstadoStyle(equipo.estado))}>
                        {equipo.estado}
                    </Badge>
                </div>
                <p className="truncate text-xs text-muted-foreground">{buildSubtitle(equipo)}</p>
            </div>

            {can('inventario.equipos.editar') && (
                <Link href={inventario.equipos.edit(equipo.etiqueta)} className="shrink-0">
                    <Button size="sm" className="h-8">
                        <Edit className="mr-1.5 h-3.5 w-3.5" />
                        Editar
                    </Button>
                </Link>
            )}
        </div>
    );
}