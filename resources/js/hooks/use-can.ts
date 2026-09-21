// hooks/use-can.ts
import { usePermissions } from './use-permissions';

/**
 * Hook simplificado para verificar permisos
 * @example
 * const can = useCan();
 * if (can('inventario.fabricantes.crear')) {
 *   // mostrar botón
 * }
 */
export function useCan() {
    const { can } = usePermissions();
    return can;
}

/**
 * Hook para verificar si NO tiene un permiso
 * @example
 * const cannot = useCannot();
 * if (cannot('inventario.equipos.eliminar')) {
 *   // ocultar acción peligrosa
 * }
 */
export function useCannot() {
    const { can } = usePermissions();
    const cannot = (permission: string) => !can(permission);
    return cannot;
}