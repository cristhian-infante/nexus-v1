import { Laptop, RotateCw, Trash2, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { router } from '@inertiajs/react';
import { useConfirmStore } from '@/stores/useConfirmStore';
import inventario from '@/routes/inventario';
import { Asignacion } from '../../types';

interface Props {
    asignacion: Asignacion;
    onUpdate?: () => void;
}

export function TrashedCard({ asignacion, onUpdate }: Props) {
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const equipo = asignacion.equipo;
    const persona = asignacion.persona;

    const nombrePersona = persona
        ? `${persona.nombres} ${persona.apellidos ?? ''}`.trim()
        : 'Sin persona';

    const handleRestore = () => {
        confirm({
            icon: 'info',
            title: 'Restaurar asignación',
            message: `¿Restaurar la asignación de "${equipo?.etiqueta}"?`,
            onConfirm: () =>
                router.patch(
                    inventario.asignaciones.restaurar(asignacion.id),
                    {},
                    {
                        preserveScroll: true,
                        preserveState: true,
                        onSuccess: () => onUpdate?.(),
                    }
                ),
        });
    };

    const handleForceDelete = () => {
        confirm({
            icon: 'error',
            title: 'Eliminar definitivamente',
            message: `Esta acción NO se puede deshacer. ¿Eliminar la asignación de "${equipo?.etiqueta}"?`,
            onConfirm: () =>
                router.delete(
                    inventario.asignaciones.eliminarDefinitivo(asignacion.id),
                    {
                        preserveScroll: true,
                        preserveState: true,
                        onSuccess: () => onUpdate?.(),
                    }
                ),
        });
    };

    return (
        <>
            <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400">
                    <Laptop className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                    <h4 className="truncate font-mono text-sm font-semibold">
                        {equipo?.etiqueta ?? '—'}
                    </h4>
                    <p className="mt-0.5 inline-flex items-center gap-1 truncate text-xs text-muted-foreground">
                        <User className="size-3 shrink-0" />
                        {nombrePersona}
                    </p>
                </div>
            </div>

            <div className="mt-3 rounded-md bg-rose-50 px-2 py-1.5 text-[11px] text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
                Eliminada el{' '}
                {new Date(
                    asignacion.deleted_at ?? asignacion.fecha_asignacion
                ).toLocaleDateString('es-PE')}
                {asignacion.eliminador?.name && ` por @${asignacion.eliminador.name}`}
            </div>

            <div className="mt-3 flex gap-2">
                {can('inventario.asignaciones.restaurar') && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 flex-1"
                        onClick={handleRestore}
                    >
                        <RotateCw className="mr-1 h-3 w-3" />
                        Restaurar
                    </Button>
                )}
                {can('inventario.asignaciones.eliminar-definitivo') && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 flex-1 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                        onClick={handleForceDelete}
                    >
                        <Trash2 className="mr-1 h-3 w-3" />
                        Eliminar
                    </Button>
                )}
            </div>
        </>
    );
}