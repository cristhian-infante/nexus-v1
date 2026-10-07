// resources/js/hooks/use-server-table.ts
import type { RequestPayload } from '@inertiajs/core';
import { router } from '@inertiajs/react';
import { useCallback, useRef, useState } from 'react';
import type { FilterValues } from '@/types/filters';

interface UseServerTableOptions {
    path: string;
    search?: string;
    filters?: FilterValues;
    debounceMs?: number;
    only?: string[];
}

export function useServerTable({
    path,
    search = '',
    filters = {},
    debounceMs = 350,
    only,
}: UseServerTableOptions) {
    const [searchTerm, setSearchTerm] = useState(search);
    const [activeFilters, setActiveFilters] = useState<FilterValues>(filters);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const buildParams = useCallback(
        (overrides: Record<string, unknown> = {}) => {
            const params: Record<string, unknown> = {
                search: searchTerm || undefined,
                ...cleanFilters(activeFilters),
                ...overrides,
            };
            Object.keys(params).forEach((key) => {
                if (params[key] === undefined || params[key] === '') {
                    delete params[key];
                }
            });
            return params;
        },
        [searchTerm, activeFilters], // Dependencia de activeFilters
    );

    const visit = useCallback(
        (params: Record<string, unknown>) => {
            router.get(path, params as RequestPayload, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
                only,
            });
        },
        [path, only],
    );

    const handleSearch = useCallback(
        (value: string) => {
            setSearchTerm(value);
            if (debounceRef.current) clearTimeout(debounceRef.current);
            debounceRef.current = setTimeout(() => {
                visit(buildParams({ search: value || undefined, page: 1 }));
            }, debounceMs);
        },
        [buildParams, visit, debounceMs],
    );

    const handlePageChange = useCallback(
        (page: number) => {
            visit(buildParams({ page }));
        },
        [buildParams, visit],
    );

    // Usamos useRef para que el callback siempre tenga la última versión del estado
    const filtersRef = useRef(activeFilters);
    filtersRef.current = activeFilters;

    const handleFilterChange = useCallback(
        (key: string, value: string | string[] | undefined) => {
            // Creamos el siguiente estado manualmente (SIN depender del closure de activeFilters)
            const next = { ...filtersRef.current };

            if (value === undefined || value === null || value === '') {
                delete next[key];
            } else if (Array.isArray(value) && value.length === 0) {
                delete next[key];
            } else {
                next[key] = value;
            }

            // Actualizamos el estado de React
            setActiveFilters(next);

            // 👇 LA CLAVE: Construimos los parámetros usando el objeto `next` (el nuevo estado)
            // y NO usando `activeFilters` (que aún no se ha actualizado por ser asíncrono)
            const params: Record<string, unknown> = {
                search: searchTerm || undefined,
                ...cleanFilters(next),
                page: 1
            };

            // Limpiamos undefined o vacíos
            Object.keys(params).forEach((key) => {
                if (params[key] === undefined || params[key] === '') {
                    delete params[key];
                }
            });

            visit(params);
        },
        [searchTerm, visit], // Eliminamos buildParams de las dependencias para evitar closure viejo
    );

    const clearFilters = useCallback(() => {
        setActiveFilters({});
        const params: Record<string, unknown> = { search: searchTerm || undefined, page: 1 };
        Object.keys(params).forEach((key) => {
            if (params[key] === undefined || params[key] === '') {
                delete params[key];
            }
        });
        visit(params);
    }, [searchTerm, visit]);

    const activeFilterCount = Object.values(activeFilters).filter(
        (v) => v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0),
    ).length;

    return {
        searchTerm,
        handleSearch,
        handlePageChange,
        activeFilters,
        handleFilterChange,
        clearFilters,
        activeFilterCount,
    };
}

function cleanFilters(filters: FilterValues) {
    const out: Record<string, unknown> = {};
    Object.entries(filters).forEach(([key, value]) => {
        if (value === undefined || value === '') return;
        if (Array.isArray(value) && value.length === 0) return;
        out[key] = Array.isArray(value) ? value.join(',') : value;
    });
    return out;
}