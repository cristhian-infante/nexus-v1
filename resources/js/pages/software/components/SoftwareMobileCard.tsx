// resources/js/pages/software/components/SoftwareMobileCard.tsx
import { useState } from 'react';
import { Pencil, Power, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import type { Software } from '../types';
import { useTipoSoftware } from '../hooks/use-tipo-software';
import { useSoftwareActions } from '../hooks/use-software-actions';
import SoftwareFormDialog from './SoftwareFormDialog';

interface Props {
    item: Software;
    onUpdate?: () => void;
}

export function SoftwareMobileCard({ item, onUpdate }: Props) {
    const [editOpen, setEditOpen] = useState(false);
    const { can } = usePermissions();
    const { permiso, Icono } = useTipoSoftware();
    const acciones = useSoftwareActions(item, onUpdate);
    const isActive = item.estado;

    return (
        <>
            <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icono className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate text-sm font-semibold">{item.nombre_mostrar || item.nombre}</h4>
                        {item.es_antivirus && (
                            <Badge variant="secondary" className="shrink-0 text-[10px]">
                                Antivirus
                            </Badge>
                        )}
                        <Badge variant={isActive ? 'default' : 'destructive'} className="shrink-0">
                            {isActive ? 'Activo' : 'Inactivo'}
                        </Badge>
                    </div>

                    <p className="mt-0.5 text-xs text-muted-foreground">
                        {[item.version && `v${item.version}`, item.fabricante, item.arquitectura].filter(Boolean).join(' · ') ||
                            'Sin detalles'}
                    </p>
                </div>
            </div>

            <div className="mt-3 flex gap-2">
                {isActive && can(permiso('editar')) && (
                    <Button variant="outline" size="sm" className="h-8 flex-1" onClick={() => setEditOpen(true)}>
                        <Pencil className="mr-1 h-3 w-3" />
                        Editar
                    </Button>
                )}
                {can(permiso('cambiar-estado')) && (
                    <Button
                        variant="outline"
                        size="sm"
                        className={`h-8 flex-1 ${isActive ? 'text-yellow-600' : 'text-green-600'}`}
                        onClick={acciones.cambiarEstado}
                    >
                        <Power className="mr-1 h-3 w-3" />
                        {isActive ? 'Desactivar' : 'Activar'}
                    </Button>
                )}
                {!isActive && can(permiso('eliminar')) && (
                    <Button variant="outline" size="sm" className="h-8 flex-1 text-red-600" onClick={acciones.eliminar}>
                        <Trash2 className="mr-1 h-3 w-3" />
                        Eliminar
                    </Button>
                )}
            </div>

            <SoftwareFormDialog open={editOpen} onOpenChange={setEditOpen} item={item} onSuccess={() => onUpdate?.()} />
        </>
    );
}
