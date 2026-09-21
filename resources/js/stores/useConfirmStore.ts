import { create } from 'zustand';

export type ConfirmVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';

export interface ConfirmOptions {
    icon?: 'warning' | 'info' | 'success' | 'error';
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    confirmVariant?: ConfirmVariant;
    confirmColor?: string;
    onConfirm?: () => void;
    onCancel?: () => void;
}

interface ConfirmState {
    isOpen: boolean;
    icon?: 'warning' | 'info' | 'success' | 'error';
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    confirmVariant?: ConfirmVariant;
    confirmColor?: string;
    onConfirm?: () => void;
    onCancel?: () => void;
    confirm: (options: ConfirmOptions) => void;
    close: () => void;
}

export const useConfirmStore = create<ConfirmState>((set) => ({
    isOpen: false,
    icon: 'warning',
    title: '',
    message: '',
    confirmText: 'Confirmar',
    cancelText: 'Cancelar',
    confirmVariant: undefined,
    confirmColor: undefined,
    onConfirm: undefined,
    onCancel: undefined,
    confirm: (options) => {
        set({
            isOpen: true,
            icon: options.icon || 'warning',
            title: options.title,
            message: options.message,
            confirmText: options.confirmText ?? 'Confirmar',
            cancelText: options.cancelText ?? 'Cancelar',
            confirmVariant: options.confirmVariant,
            confirmColor: options.confirmColor,
            onConfirm: options.onConfirm,
            onCancel: options.onCancel,
        });
    },
    close: () => {
        set({
            isOpen: false,
            confirmText: 'Confirmar',
            cancelText: 'Cancelar',
            confirmVariant: undefined,
            confirmColor: undefined,
            onConfirm: undefined,
            onCancel: undefined,
        });
    },
}));