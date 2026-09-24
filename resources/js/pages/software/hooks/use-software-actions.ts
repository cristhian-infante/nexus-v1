// resources/js/pages/software/hooks/use-software-actions.ts
import { router } from '@inertiajs/react';
import { toast } from 'sonner';
import { useConfirmStore } from '@/stores/useConfirmStore';
import software from '@/routes/software';
import type { Software } from '../types';
import { useTipoSoftware } from './use-tipo-software';

/**
 * Acciones compartidas por la tabla (desktop) y las cards (móvil).
 */
export function useSoftwareActions(item: Software, onUpdate?: () => void) {
    const confirm = useConfirmStore((state) => state.confirm);
    const { slug, etiqueta } = useTipoSoftware();

    const args = { tipo: slug, software: item.id };
    const opciones = {
        preserveScroll: true,
        preserveState: true,
        onSuccess: () => onUpdate?.(),
        // Errores de negocio del backend (ValidationException con clave "general")
        onError: (errors: Record<string, string>) => {
            const mensaje = Object.values(errors)[0];
            if (mensaje) toast.error(mensaje);
        },
    };

    const cambiarEstado = () => {
        const activo = item.estado;
        confirm({
            icon: activo ? 'warning' : 'info',
            title: `${activo ? 'Desactivar' : 'Activar'} ${etiqueta.toLowerCase()}`,
            message: `¿Estás seguro de ${activo ? 'desactivar' : 'activar'} "${item.nombre}"?`,
            onConfirm: () => router.patch(software.cambiarEstado(args), {}, opciones),
        });
    };

    const eliminar = () => {
        confirm({
            icon: 'warning',
            title: `Eliminar ${etiqueta.toLowerCase()}`,
            message: `¿Estás seguro de eliminar "${item.nombre}"? Se enviará a la papelera.`,
            onConfirm: () => router.delete(software.destroy(args), opciones),
        });
    };

    const restaurar = () => {
        confirm({
            icon: 'info',
            title: `Restaurar ${etiqueta.toLowerCase()}`,
            message: `¿Estás seguro de restaurar "${item.nombre}"?`,
            onConfirm: () => router.patch(software.restaurar(args), {}, opciones),
        });
    };

    const eliminarDefinitivo = () => {
        confirm({
            icon: 'error',
            title: 'Eliminar definitivamente',
            message: `¿Estás seguro de eliminar definitivamente "${item.nombre}"? Esta acción no se puede deshacer.`,
            onConfirm: () => router.delete(software.eliminarDefinitivo(args), opciones),
        });
    };

    return { cambiarEstado, eliminar, restaurar, eliminarDefinitivo };
}
