import { useEffect } from 'react';
import { usePage, router } from '@inertiajs/react';
import { toast } from 'sonner';

export type PermissionGuardOptions = {
    /**
     * Si es true, redirige al dashboard en lugar de mostrar error
     * @default false
     */
    redirect?: boolean;
    /**
     * Ruta de redirección cuando no tiene permisos
     * @default 'dashboard'
     */
    redirectTo?: string;
    /**
     * Mensaje de error personalizado
     */
    errorMessage?: string;
};

/**
 * Hook para proteger páginas que requieren permisos específicos
 * @param requiredPermissions - Lista de permisos requeridos (si es null, solo verifica autenticación)
 * @param options - Opciones de configuración
 */
export function usePermissionGuard(
    requiredPermissions?: string | string[] | null,
    options: PermissionGuardOptions = {}
): {
    hasPermission: boolean;
    loading: boolean;
} {
    const { permissions = [], auth } = usePage().props as {
        permissions?: string[];
        auth?: {
            user?: {
                id: number;
                name: string;
                email: string;
            };
        };
    };

    const {
        redirect = false,
        redirectTo = 'dashboard',
        errorMessage = 'No tienes permisos para acceder a esta página.',
    } = options;

    const isAuthenticated = !!auth?.user;

    // Verificar si tiene los permisos requeridos
    const hasRequiredPermissions = (): boolean => {
        // Si no se requieren permisos específicos, solo verificar autenticación
        if (!requiredPermissions) {
            return isAuthenticated;
        }

        const requiredList = Array.isArray(requiredPermissions)
            ? requiredPermissions
            : [requiredPermissions];

        // Si la lista está vacía, solo verificar autenticación
        if (requiredList.length === 0) {
            return isAuthenticated;
        }

        // Verificar que tenga TODOS los permisos requeridos
        return requiredList.every(permission => permissions.includes(permission));
    };

    const hasPermission = hasRequiredPermissions();

    useEffect(() => {
        if (!isAuthenticated) {
            // Redirigir al login si no está autenticado
            router.visit('/login');
            return;
        }

        if (!hasPermission) {
            if (redirect) {
                router.visit(redirectTo);
            } else {
                toast.error(errorMessage);
                // También podrías mostrar un modal o mensaje en la UI
            }
        }
    }, [hasPermission, isAuthenticated, redirect, redirectTo, errorMessage]);

    return {
        hasPermission,
        loading: false, // Podrías agregar un estado de carga si es necesario
    };
}