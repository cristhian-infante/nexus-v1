// resources/js/pages/soporte/catalogos/components/comunes.tsx
import { router } from '@inertiajs/react';
import type { RouteDefinition } from '@/wayfinder';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import { useConfirmStore } from '@/stores/useConfirmStore';
import { cn } from '@/lib/utils';

const opcionesVisita = {
    preserveScroll: true,
    preserveState: true,
    // Errores de negocio (p. ej. "tiene tickets, desactívalo") llegan como error de validación
    onError: (errores: Record<string, string>) => {
        const mensaje = Object.values(errores)[0];
        if (mensaje) toast.error(mensaje);
    },
};

/** Cabecera de cada pestaña: título, ayuda y botón de nuevo. */
export function CabeceraSeccion({
    titulo,
    ayuda,
    onNuevo,
    textoNuevo,
}: {
    titulo: string;
    ayuda: string;
    onNuevo: () => void;
    textoNuevo: string;
}) {
    return (
        <div className="flex flex-col gap-3 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h2 className="text-sm font-semibold">{titulo}</h2>
                <p className="text-xs text-muted-foreground">{ayuda}</p>
            </div>
            <Button size="sm" onClick={onNuevo}>
                <Plus className="mr-1.5 h-4 w-4" />
                {textoNuevo}
            </Button>
        </div>
    );
}

/** Interruptor de activo/inactivo que guarda al instante. */
export function InterruptorEstado({
    activo,
    ruta,
    nombre,
}: {
    activo: boolean;
    ruta: RouteDefinition<'patch'>;
    nombre: string;
}) {
    return (
        <div className="flex items-center gap-2">
            <Switch
                checked={activo}
                onCheckedChange={() =>
                    router.patch(ruta.url, {}, opcionesVisita)
                }
                aria-label={`${activo ? 'Desactivar' : 'Activar'} ${nombre}`}
            />
            <span
                className={cn(
                    'text-xs',
                    activo ? 'text-emerald-600' : 'text-muted-foreground',
                )}
            >
                {activo ? 'Activo' : 'Inactivo'}
            </span>
        </div>
    );
}

/** Editar y eliminar. Eliminar solo se habilita si el registro no tiene tickets. */
export function AccionesFila({
    onEditar,
    rutaEliminar,
    nombre,
    ticketsCount,
}: {
    onEditar: () => void;
    rutaEliminar: RouteDefinition<'delete'>;
    nombre: string;
    ticketsCount: number;
}) {
    const confirmar = useConfirmStore((estado) => estado.confirm);
    const enUso = ticketsCount > 0;

    const eliminar = () =>
        confirmar({
            icon: 'error',
            title: 'Eliminar',
            message: `¿Eliminar "${nombre}"? Esta acción no se puede deshacer.`,
            onConfirm: () => router.delete(rutaEliminar.url, opcionesVisita),
        });

    return (
        <div className="flex justify-end gap-1">
            <Button
                variant="ghost"
                size="icon"
                className="size-8"
                onClick={onEditar}
                aria-label={`Editar ${nombre}`}
            >
                <Pencil className="size-4" />
            </Button>
            <Tooltip>
                <TooltipTrigger asChild>
                    {/* span: el tooltip debe verse aunque el botón esté deshabilitado */}
                    <span>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 text-muted-foreground hover:text-red-600"
                            onClick={eliminar}
                            disabled={enUso}
                            aria-label={`Eliminar ${nombre}`}
                        >
                            <Trash2 className="size-4" />
                        </Button>
                    </span>
                </TooltipTrigger>
                <TooltipContent>
                    {enUso
                        ? `Tiene ${ticketsCount} tickets: desactívalo en lugar de eliminarlo`
                        : 'Eliminar'}
                </TooltipContent>
            </Tooltip>
        </div>
    );
}

export function Campo({
    id,
    label,
    error,
    ayuda,
    children,
}: {
    id?: string;
    label: string;
    error?: string;
    ayuda?: string;
    children: React.ReactNode;
}) {
    return (
        <div className="grid gap-1.5">
            <Label htmlFor={id}>{label}</Label>
            {children}
            {ayuda && !error && (
                <p className="text-xs text-muted-foreground">{ayuda}</p>
            )}
            <InputError message={error} />
        </div>
    );
}

export function ContadorTickets({ cantidad }: { cantidad: number }) {
    return (
        <span
            className={cn(
                'text-xs tabular-nums',
                cantidad ? 'text-foreground' : 'text-muted-foreground',
            )}
        >
            {cantidad}
        </span>
    );
}

export const visitaFormulario = (onListo: () => void) => ({
    preserveScroll: true,
    preserveState: true,
    onSuccess: onListo,
});
