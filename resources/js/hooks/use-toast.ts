// hooks/use-toast.ts
import { toast as sonnerToast } from 'sonner';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export function useToast() {
    const success = (message: string) => sonnerToast.success(message);
    const error = (message: string) => sonnerToast.error(message);
    const warning = (message: string) => sonnerToast.warning(message);
    const info = (message: string) => sonnerToast.info(message);

    return { success, error, warning, info };
}