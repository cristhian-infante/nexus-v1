import { useCallback } from 'react';

export type GetInitialsFn = (fullName: string) => string;

function getInitial(name: string): string {
    return Array.from(name)[0] ?? '';
}

/**
 * Palabras del nombre que cuentan para las iniciales. Descarta lo que el AD agrega entre
 * paréntesis, como "(OSF-PAI)", y lo que no empieza con letra.
 */
function palabrasDelNombre(fullName: string): string[] {
    return fullName
        .replace(/\([^)]*\)?/gu, ' ')
        .trim()
        .split(/\s+/u)
        .filter((palabra) => /^\p{L}/u.test(palabra));
}

export function useInitials(): GetInitialsFn {
    return useCallback((fullName: string): string => {
        const names = palabrasDelNombre(fullName);

        if (names.length === 0) {
            return '';
        }

        if (names.length === 1) {
            return getInitial(names[0]).toUpperCase();
        }

        const firstInitial = getInitial(names[0]);
        const lastInitial = getInitial(names[names.length - 1]);

        return `${firstInitial}${lastInitial}`.toUpperCase();
    }, []);
}
