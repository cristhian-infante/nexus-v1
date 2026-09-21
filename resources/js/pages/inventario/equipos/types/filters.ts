// resources/js/types/filters.ts
export interface FilterOption {
    label: string;
    value: string;
}

export type FilterType = 'select' | 'multiselect' | 'date-range' | 'boolean' | 'text';

export interface FilterConfig {
    key: string;
    label: string;
    type: FilterType;
    options?: FilterOption[];
    placeholder?: string;
    /** Para búsqueda asíncrona (carga bajo demanda) */
    async?: boolean;
    /** Función para cargar opciones de forma asíncrona */
    loadOptions?: (search: string) => Promise<any[]>;
}

export interface DateRangeValue {
    from?: string;
    to?: string;
}

export type FilterValue = string | string[] | boolean | DateRangeValue | undefined;
export type FilterValues = Record<string, FilterValue>;