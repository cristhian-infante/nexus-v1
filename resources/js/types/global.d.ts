import type { RowData } from '@tanstack/react-table';
import type { Auth } from '@/types/auth';

declare module 'react' {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}
declare module '@tanstack/react-table' {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    interface ColumnMeta<TData extends RowData, TValue> {
        /** Oculta la columna en la vista de tarjetas (móvil) */
        hideOnMobile?: boolean;
        /** Oculta la columna en la tabla de escritorio */
        hideOnDesktop?: boolean;
    }
}

export { };

declare global {
    interface Window {
        __clearEvidencias?: () => void;
    }
}