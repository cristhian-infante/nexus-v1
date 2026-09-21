import { PenTool, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { router } from '@inertiajs/react';
import { useConfirmStore } from '@/stores/useConfirmStore';
import inventario from '@/routes/inventario';
import { FirmaUsuario } from '../../types';

interface Props {
    firma: FirmaUsuario;
    onUpdate?: () => void;
}

export function TrashedCard({ firma, onUpdate }: Props) {
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const handleRestore = () => {
        confirm({
            icon: 'info',
            title: 'Restaurar firma',
            message: `¿Restaurar la firma de "${firma.nombre_mostrar}"?`,
            onConfirm: () =>
                router.patch(
                    inventario.firmasUsuarios.restaurar(firma.id).url,
                    {},
                    { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
                ),
        });
    };

    return (
        <>
            <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-rose-100 text-rose-700">
                    <PenTool className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                    <h4 className="truncate text-sm font-semibold">
                        {firma.nombre_mostrar}
                    </h4>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {firma.cargo ?? 'Sin cargo'}
                    </p>
                </div>
            </div>

            <div className="mt-3 rounded-md bg-rose-50 px-2 py-1.5 text-[11px] text-rose-700">
                Eliminada el{' '}
                {new Date(firma.deleted_at ?? firma.created_at).toLocaleDateString('es-PE')}
                {firma.eliminador?.name && ` por @${firma.eliminador.name}`}
            </div>

            {can('inventario.firmas-usuarios.restaurar') && (
                <div className="mt-3">
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-full"
                        onClick={handleRestore}
                    >
                        <RotateCw className="mr-1 h-3 w-3" />
                        Restaurar
                    </Button>
                </div>
            )}
        </>
    );
}