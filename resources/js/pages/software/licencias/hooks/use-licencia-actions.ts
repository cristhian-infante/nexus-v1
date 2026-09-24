// resources/js/pages/software/licencias/hooks/use-licencia-actions.ts
import { router } from '@inertiajs/react';
import { toast } from 'sonner';
import { useConfirmStore } from '@/stores/useConfirmStore';
import licencias from '@/routes/licencias';
import type { Licencia } from '../types';

/** Acciones compartidas por la tabla (desktop), las cards (móvil) y la papelera. */
export function useLicenciaActions(licencia: Licencia) {
    const confirm = useConfirmStore((state) => state.confirm);
    const nombre = licencia.software?.nombre_mostrar || licencia.software?.nombre || `Licencia #${licencia.id}`;

    const opciones = {
        preserveScroll: true,
        preserveState: true,
        // Reglas de negocio del backend (ValidationException con clave "general")
        onError: (errors: Record<string, string>) => {
            const mensaje = Object.values(errors)[0];
            if (mensaje) toast.error(mensaje);
        },
    };

    return {
        nombre,
        cambiarEstado: () =>
            confirm({
                icon: licencia.estado ? 'warning' : 'info',
                title: licencia.estado ? 'Desactivar licencia' : 'Activar licencia',
                message: `¿Estás seguro de ${licencia.estado ? 'desactivar' : 'activar'} la licencia de "${nombre}"?`,
                onConfirm: () => router.patch(licencias.cambiarEstado(licencia.id), {}, opciones),
            }),
        eliminar: () =>
            confirm({
                icon: 'warning',
                title: 'Eliminar licencia',
                message: `¿Estás seguro de eliminar la licencia de "${nombre}"? Se enviará a la papelera.`,
                onConfirm: () => router.delete(licencias.destroy(licencia.id), opciones),
            }),
        restaurar: () =>
            confirm({
                icon: 'info',
                title: 'Restaurar licencia',
                message: `¿Estás seguro de restaurar la licencia de "${nombre}"?`,
                onConfirm: () => router.patch(licencias.restaurar(licencia.id), {}, opciones),
            }),
        eliminarDefinitivo: () =>
            confirm({
                icon: 'error',
                title: 'Eliminar definitivamente',
                message: `¿Estás seguro de eliminar definitivamente la licencia de "${nombre}"? Esta acción no se puede deshacer.`,
                onConfirm: () => router.delete(licencias.eliminarDefinitivo(licencia.id), opciones),
            }),
    };
}
