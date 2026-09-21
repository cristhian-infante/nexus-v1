// resources/js/pages/inventario/actas/hooks/useActasFilters.ts
import { router } from '@inertiajs/react';
import { useState } from 'react';
import inventario from '@/routes/inventario';
import { EstadoAprobacion } from '../types/types';

interface UseActasFiltersOptions {
    initialEstado?: EstadoAprobacion;
}

/**
 * Hook para manejar los filtros de la bandeja de actas.
 * Mantiene el estado local sincronizado con los query params.
 */
export function useActasFilters({ initialEstado = 'PENDIENTE' }: UseActasFiltersOptions = {}) {
    const [estado, setEstado] = useState<EstadoAprobacion>(initialEstado);

    const changeEstado = (nuevoEstado: EstadoAprobacion) => {
        setEstado(nuevoEstado);
        router.get(
            inventario.actas.index(),
            { estado: nuevoEstado },
            { preserveScroll: true, preserveState: true, replace: true }
        );
    };

    return {
        estado,
        changeEstado,
    };
}