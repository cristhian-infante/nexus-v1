import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { AlertTriangle, Info, CheckCircle2, XCircle } from 'lucide-react';
import { useConfirmStore } from '@/stores/useConfirmStore';

const ICONS = {
    warning: { Icon: AlertTriangle, className: 'text-yellow-500' },
    info: { Icon: Info, className: 'text-blue-500' },
    success: { Icon: CheckCircle2, className: 'text-green-500' },
    error: { Icon: XCircle, className: 'text-red-500' },
};

export function ConfirmDialog() {
    const {
        isOpen,
        icon,
        title,
        message,
        confirmText,
        cancelText,
        confirmVariant,
        confirmColor,
        onConfirm,
        onCancel,
        close,
    } = useConfirmStore();

    const { Icon, className } = ICONS[icon ?? 'warning'];

    const variant =
        confirmVariant ??
        (confirmColor === 'destructive' ? 'destructive' : icon === 'error' ? 'destructive' : 'default');

    function handleConfirm() {
        onConfirm?.();
        close();
    }

    function handleCancel() {
        onCancel?.();
        close();
    }

    return (
        <AlertDialog open={isOpen} onOpenChange={(open) => !open && handleCancel()}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <div className="flex items-center gap-3">
                        <Icon className={`h-6 w-6 shrink-0 ${className}`} />
                        <AlertDialogTitle>{title}</AlertDialogTitle>
                    </div>
                    <AlertDialogDescription>{message}</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={handleCancel}>
                        {cancelText || 'Cancelar'}
                    </AlertDialogCancel>
                    <AlertDialogAction variant={variant} onClick={handleConfirm}>
                        {confirmText || 'Confirmar'}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}