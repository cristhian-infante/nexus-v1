import { usePage } from '@inertiajs/react';

export function usePermissions() {
    const { permissions } = usePage().props as { permissions?: string[] };

    const can = (permission: string): boolean => {
        if (!permissions) return false;
        return permissions.includes(permission);
    };

    return { can, permissions };
}