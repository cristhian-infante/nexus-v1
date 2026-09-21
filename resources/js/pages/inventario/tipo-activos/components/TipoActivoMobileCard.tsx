// resources/js/pages/inventario/tipo-activos/components/TipoActivoMobileCard.tsx

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tag, Pencil, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TipoActivo } from '../types/types';

interface TipoActivoMobileCardProps {
    tipoActivo: TipoActivo;
    canEdit: boolean;
    canDelete: boolean;
    onEdit: () => void;
    onDelete: () => void;
}

export function TipoActivoMobileCard({
    tipoActivo,
    canEdit,
    canDelete,
    onEdit,
    onDelete,
}: TipoActivoMobileCardProps) {
    const isActive = tipoActivo.estado;

    return (
        <>
            {/* Cabecera */}
            <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Tag className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate text-sm font-semibold">
                            {tipoActivo.nombre}
                        </h4>
                        <Badge
                            variant={isActive ? 'default' : 'secondary'}
                            className={cn(
                                'shrink-0 border',
                                isActive
                                    ? 'border-emerald-200 bg-emerald-100 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400'
                                    : 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                            )}
                        >
                            {isActive ? 'Activo' : 'Inactivo'}
                        </Badge>
                    </div>

                    {tipoActivo.abreviatura && (
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            Abreviatura: <span className="font-medium">{tipoActivo.abreviatura}</span>
                        </p>
                    )}

                    {tipoActivo.descripcion && (
                        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                            {tipoActivo.descripcion}
                        </p>
                    )}
                </div>
            </div>

            {/* Acciones */}
            <div className="mt-3 flex gap-2">
                {canEdit && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 flex-1"
                        onClick={onEdit}
                    >
                        <Pencil className="mr-1 h-3 w-3" />
                        Editar
                    </Button>
                )}
                {isActive && canDelete && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 flex-1 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                        onClick={onDelete}
                    >
                        <Trash2 className="mr-1 h-3 w-3" />
                        Eliminar
                    </Button>
                )}
            </div>
        </>
    );
}