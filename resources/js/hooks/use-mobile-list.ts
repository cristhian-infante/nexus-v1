// resources/js/hooks/use-mobile-list.ts
import { useState, useEffect, useRef } from 'react';
import { router } from '@inertiajs/react';

interface UseMobileListProps {
    path: string;
    search?: string;
    only?: string[];
    preserveScroll?: boolean;
    preserveState?: boolean;
}

export function useMobileList({
    path,
    search = '',
    only = [],
    preserveScroll = true,
    preserveState = true,
}: UseMobileListProps) {
    const [searchTerm, setSearchTerm] = useState(search || '');
    const [isSearching, setIsSearching] = useState(false);
    const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

    // Sincronizar cuando cambia el search de las props
    useEffect(() => {
        if (search !== searchTerm) {
            setSearchTerm(search || '');
        }
    }, [search]);

    const handleSearch = (value: string) => {
        setSearchTerm(value);
        setIsSearching(true);

        // Limpiar timeout anterior
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        // Debounce para evitar muchas peticiones
        timeoutRef.current = setTimeout(() => {
            router.get(
                path,
                { search: value || undefined },
                {
                    preserveScroll,
                    preserveState,
                    only: only.length > 0 ? only : undefined,
                    onFinish: () => setIsSearching(false),
                }
            );
        }, 300);
    };

    const handlePageChange = (page: number) => {
        router.get(
            path,
            {
                page,
                search: searchTerm || undefined
            },
            {
                preserveScroll,
                preserveState,
                only: only.length > 0 ? only : undefined,
            }
        );
    };

    // Limpiar timeout al desmontar
    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return {
        searchTerm,
        handleSearch,
        handlePageChange,
        isSearching,
    };
}