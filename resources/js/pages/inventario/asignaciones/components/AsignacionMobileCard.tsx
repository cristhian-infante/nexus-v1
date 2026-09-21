// resources/js/pages/inventario/asignaciones/components/AsignacionMobileCard.tsx

import {
    Laptop,
    Eye,
    ArrowLeftToLine,
    User,
    Calendar,
    Monitor,
    Building2,
    AlertTriangle,
    Trash2,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link, router } from '@inertiajs/react';
import { useConfirmStore } from '@/stores/useConfirmStore';
import { usePermissions } from '@/hooks/use-permissions';
import inventario from '@/routes/inventario';
import { cn } from '@/lib/utils';
import { Asignacion } from '../types';

interface Props {
    asignacion: Asignacion;
    onUpdate?: () => void;
}

export function AsignacionMobileCard({ asignacion, onUpdate }: Props) {
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const equipo = asignacion.equipo;
    const persona = asignacion.persona;

    const estaDevuelta =
        asignacion.fecha_devolucion !== null ||
        equipo?.estado === 'INACTIVO' ||
        equipo?.estado === 'BAJA';

    const nombrePersona = persona
        ? `${persona.nombres} ${persona.apellidos ?? ''}`.trim()
        : 'Sin persona';

    // Determinar ícono según tipo de activo
    const getIcon = (tipoNombre?: string) => {
        const t = tipoNombre?.toLowerCase() ?? '';
        if (t.includes('laptop') || t.includes('portatil')) return Laptop;
        if (t.includes('pc') || t.includes('monitor')) return Monitor;
        return Laptop;
    };

    const Icon = getIcon(equipo?.tipo_activo?.nombre);

    // Manejar devolución con confirmación
    const handleDevolver = () => {
        confirm({
            icon: 'info',
            title: 'Devolver equipo',
            message: `¿Confirmas la devolución de "${equipo?.etiqueta}"? Se abrirá el formulario de devolución.`,
            onConfirm: () => {
                router.visit(inventario.asignaciones.devolver.form(asignacion.id));
            },
        });
    };

    const handleEliminar = () => {
            confirm({
                icon: 'warning',
                title: 'Eliminar asignación',
                message: `¿Enviar la asignación de "${equipo?.etiqueta}" a la papelera? Podrás restaurarla después.`,
                onConfirm: () =>
                    router.delete(inventario.asignaciones.destroy(asignacion.id), {
                        preserveScroll: true,
                        preserveState: true,
                        onSuccess: () => onUpdate?.(),
                    }),
            });
        };

    return (
        <>
            {/* Cabecera */}
            <div className="flex items-start gap-3">
                <div
                    className={cn(
                        'flex size-10 shrink-0 items-center justify-center rounded-md',
                        estaDevuelta
                            ? 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                            : 'bg-primary/10 text-primary'
                    )}
                >
                    <Icon className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate font-mono text-sm font-semibold">
                            {equipo?.etiqueta ?? '—'}
                        </h4>
                        <Badge
                            variant={estaDevuelta ? 'secondary' : 'default'}
                            className={cn(
                                'shrink-0 border',
                                estaDevuelta
                                    ? 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                                    : 'border-emerald-200 bg-emerald-100 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400'
                            )}
                        >
                            {estaDevuelta ? 'Devuelto' : 'Vigente'}
                        </Badge>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {[equipo?.fabricante?.nombre, equipo?.modelo?.nombre]
                            .filter(Boolean)
                            .join(' ') || 'Sin marca / modelo'}
                    </p>
                </div>
            </div>

            {/* Info: persona + fecha */}
            <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
                <div className="flex min-w-0 items-center gap-2 text-muted-foreground">
                    <User className="size-3.5 shrink-0" />
                    <span className="truncate">{nombrePersona}</span>
                </div>
                <div className="flex min-w-0 items-center gap-2 text-muted-foreground">
                    <Calendar className="size-3.5 shrink-0" />
                    <span className="truncate">
                        {new Date(asignacion.fecha_asignacion).toLocaleDateString('es-PE')}
                    </span>
                </div>

                {persona?.empresa?.abreviatura && (
                    <div className="col-span-2 flex min-w-0 items-center gap-2 text-muted-foreground">
                        <Building2 className="size-3.5 shrink-0" />
                        <span className="truncate">
                            {persona.empresa.abreviatura}
                            {persona.cargo?.nombre && ` · ${persona.cargo.nombre}`}
                        </span>
                    </div>
                )}

                {estaDevuelta && asignacion.fecha_devolucion && (
                    <div className="col-span-2 mt-1 flex items-start gap-2 rounded-md bg-slate-50 px-2 py-1.5 text-[11px] text-slate-600 dark:bg-slate-900/40 dark:text-slate-400">
                        <AlertTriangle className="mt-0.5 size-3 shrink-0" />
                        <span>
                            Devuelto el{' '}
                            {new Date(asignacion.fecha_devolucion).toLocaleDateString('es-PE')}
                        </span>
                    </div>
                )}
            </div>

            {/* Acciones */}
            {/* Acciones */}
            <div className="mt-3 flex gap-2">
                <Link href={inventario.asignaciones.show(asignacion.id)} className="flex-1">
                    <Button variant="outline" size="sm" className="h-8 w-full">
                        <Eye className="mr-1 h-3 w-3" />
                        Ver
                    </Button>
                </Link>

                {!estaDevuelta && can('inventario.asignaciones.devolver') && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 flex-1 text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
                        onClick={handleDevolver}
                    >
                        <ArrowLeftToLine className="mr-1 h-3 w-3" />
                        Devolver
                    </Button>
                )}

                {estaDevuelta && can('inventario.asignaciones.eliminar') && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 flex-1 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                        onClick={handleEliminar}
                    >
                        <Trash2 className="mr-1 h-3 w-3" />
                        Eliminar
                    </Button>
                )}
            </div>
        </>
    );
}