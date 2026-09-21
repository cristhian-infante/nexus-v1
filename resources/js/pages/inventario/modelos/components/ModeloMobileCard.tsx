// resources/js/pages/inventario/modelos/components/ModeloMobileCard.tsx

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Pencil,
    Trash2,
    Tag,
    Laptop,
    Cpu,
    HardDrive,
    MemoryStick,
    Monitor,
    CircuitBoard,
    Package,
    Server,
    Power,
    ChevronDown,
    ChevronUp,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useConfirmStore } from '@/stores/useConfirmStore';
import { router } from '@inertiajs/react';
import inventario from '@/routes/inventario';
import { usePermissions } from '@/hooks/use-permissions';

interface ModeloMobileCardProps {
    modelo: any;
    onEdit: () => void;
    onDelete: () => void;
    canEdit: boolean;
    canDelete: boolean;
    onUpdate?: () => void;
}

export default function ModeloMobileCard({
    modelo,
    onEdit,
    onDelete,
    canEdit,
    canDelete,
    onUpdate,
}: ModeloMobileCardProps) {
    const [expanded, setExpanded] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const fabricanteNombre = modelo.fabricante?.nombre || 'Sin fabricante';
    const tipoActivoNombre = modelo.tipo_activo?.nombre || 'Sin tipo';
    const isActive = modelo.estado;

    // Ícono según tipo
    const getIcon = (tipo: string) => {
        const t = tipo?.toLowerCase() || '';
        if (t.includes('laptop') || t.includes('portatil')) return Laptop;
        if (t.includes('pc') || t.includes('computadora') || t.includes('equipo')) return Monitor;
        if (t.includes('impresora')) return HardDrive;
        if (t.includes('servidor')) return Server;
        if (t.includes('accesorio')) return Package;
        return Tag;
    };

    const Icon = getIcon(tipoActivoNombre);

    const handleToggleEstado = () => {
        confirm({
            icon: isActive ? 'warning' : 'info',
            title: isActive ? 'Desactivar modelo' : 'Activar modelo',
            message: `¿Estás seguro de ${isActive ? 'desactivar' : 'activar'} "${modelo.nombre}"?`,
            onConfirm: () =>
                router.patch(
                    inventario.modelos.cambiarEstado(modelo.id),
                    {},
                    {
                        preserveScroll: true,
                        preserveState: true,
                        onSuccess: () => onUpdate?.(),
                    }
                ),
        });
    };

    const hasEspecificaciones =
        modelo.cpu ||
        modelo.ram_gb ||
        modelo.disco_duro_gb ||
        modelo.tipo_disco_duro ||
        modelo.ssd_gb ||
        modelo.gpu ||
        modelo.motherboard;

    const specCount = [
        modelo.cpu,
        modelo.ram_gb,
        modelo.disco_duro_gb,
        modelo.tipo_disco_duro,
        modelo.ssd_gb,
        modelo.gpu,
        modelo.motherboard,
    ].filter(Boolean).length;

    return (
        <>
            {/* Cabecera */}
            <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate text-sm font-semibold">
                            {modelo.nombre || 'Sin nombre'}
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

                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {fabricanteNombre} · {tipoActivoNombre}
                    </p>
                </div>
            </div>

            {/* Especificaciones */}
            {hasEspecificaciones && (
                <div className="mt-3">
                    <button
                        type="button"
                        onClick={() => setExpanded((v) => !v)}
                        className="flex w-full items-center justify-between text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <span className="flex items-center gap-1.5">
                            <Cpu className="size-3.5" />
                            <span className="font-medium">
                                {specCount} {specCount === 1 ? 'especificación' : 'especificaciones'}
                            </span>
                        </span>
                        <span className="flex items-center gap-1">
                            {expanded ? (
                                <>
                                    <ChevronUp className="size-3.5" />
                                    Ver menos
                                </>
                            ) : (
                                <>
                                    <ChevronDown className="size-3.5" />
                                    Ver más
                                </>
                            )}
                        </span>
                    </button>

                    {/* Grid de specs */}
                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                        {modelo.cpu && (
                            <SpecBadge icon={Cpu}>
                                <span className="truncate">{modelo.cpu}</span>
                            </SpecBadge>
                        )}
                        {modelo.ram_gb && (
                            <SpecBadge icon={MemoryStick}>
                                {modelo.ram_gb} GB RAM
                            </SpecBadge>
                        )}
                        {modelo.disco_duro_gb && (
                            <SpecBadge icon={HardDrive}>
                                <span className="truncate">HDD {modelo.disco_duro_gb}GB</span>
                            </SpecBadge>
                        )}
                        {modelo.tipo_disco_duro && (
                            <SpecBadge icon={HardDrive}>
                                {modelo.tipo_disco_duro}
                            </SpecBadge>
                        )}

                        {/* Extendidas */}
                        {expanded && (
                            <>
                                {modelo.ssd_gb && (
                                    <SpecBadge icon={HardDrive}>
                                        SSD {modelo.ssd_gb}GB
                                    </SpecBadge>
                                )}
                                {modelo.gpu && (
                                    <SpecBadge icon={Monitor} className="col-span-2">
                                        <span className="truncate">{modelo.gpu}</span>
                                    </SpecBadge>
                                )}
                                {modelo.motherboard && (
                                    <SpecBadge icon={CircuitBoard} className="col-span-2">
                                        <span className="truncate">{modelo.motherboard}</span>
                                    </SpecBadge>
                                )}
                            </>
                        )}
                    </div>
                </div>
            )}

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

                {isActive ? (
                    canEdit && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="h-8 flex-1 text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
                            onClick={handleToggleEstado}
                        >
                            <Power className="mr-1 h-3 w-3" />
                            Desactivar
                        </Button>
                    )
                ) : (
                    <>
                        {canEdit && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8 flex-1 text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                                onClick={handleToggleEstado}
                            >
                                <Power className="mr-1 h-3 w-3" />
                                Activar
                            </Button>
                        )}
                        {canDelete && (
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
                    </>
                )}
            </div>
        </>
    );
}

/* -------------------------------------------------------------------------- */
/* Helper: chip de especificación                                              */
/* -------------------------------------------------------------------------- */

function SpecBadge({
    icon: Icon,
    children,
    className,
}: {
    icon: React.ComponentType<{ className?: string }>;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'flex items-center gap-1.5 rounded bg-muted/40 px-2 py-1 text-xs text-muted-foreground',
                className
            )}
        >
            <Icon className="size-3 shrink-0" />
            {children}
        </div>
    );
}