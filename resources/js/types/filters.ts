// types/filters.ts
export type FilterValue = string | string[] | { from?: string; to?: string } | undefined;

export interface FilterValues {
    [key: string]: FilterValue;
}

export interface FilterOption {
    value: string;
    label: string;
}

export interface FilterConfig {
    key: string;
    label: string;
    type: 'select' | 'multiselect' | 'date-range' | 'boolean' | 'text' | 'number';
    options?: FilterOption[];
    placeholder?: string;
    className?: string;
}