// resources/js/pages/software/trashed/components/TrashedCard.tsx
import { RotateCw, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import type { Software } from '../../types';
import { useTipoSoftware } from '../../hooks/use-tipo-software';
import { useSoftwareActions } from '../../hooks/use-software-actions';

interface Props {
    item: Software;
    onUpdate?: () => void;
}

export function TrashedCard({ item, onUpdate }: Props) {
    const { can } = usePermissions();
    const { permiso, Icono } = useTipoSoftware();
    const acciones = useSoftwareActions(item, onUpdate);

    return (
        <div className="flex items-center gap-3">
            <div className="flex size-9 flex-shrink-0 items-center justify-center rounded-md bg-rose-100 text-rose-700">
                <Icono className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
                <h4 className="truncate text-sm font-semibold">
                    {item.nombre} {item.version}
                </h4>
                <p className="truncate text-xs text-muted-foreground">
                    Eliminado: {item.deleted_at ? new Date(item.deleted_at).toLocaleString('es-PE') : '—'} por @
                    {item.eliminador?.name || 'Sistema'}
                </p>
            </div>
            <div className="flex flex-shrink-0 gap-1">
                {can(permiso('restaurar')) && (
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={acciones.restaurar}>
                        <RotateCw className="h-4 w-4" />
                    </Button>
                )}
                {can(permiso('eliminar-definitivo')) && (
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0 text-red-600" onClick={acciones.eliminarDefinitivo}>
                        <Trash2 className="h-4 w-4" />
                    </Button>
                )}
            </div>
        </div>
    );
}
