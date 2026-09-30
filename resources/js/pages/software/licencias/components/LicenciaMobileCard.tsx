// resources/js/pages/software/licencias/components/LicenciaMobileCard.tsx
import { useState } from 'react';
import { Eye, KeyRound, Pencil, Power, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import type { Licencia } from '../types';
import { useLicenciaActions } from '../hooks/use-licencia-actions';
import LicenciaFormDialog from './LicenciaFormDialog';
import { LicenciaDetalleDialog } from './LicenciaDetalleDialog';
import { VerClaveDialog } from './VerClaveDialog';
import { nombreSoftware } from './Columns';
import { PuestosUso, textoVencimiento, VigenciaBadge } from './vigencia';

/** Mismo diseño que SoftwareMobileCard: cabecera con ícono y estado, datos y fila de acciones. */
export function LicenciaMobileCard({ licencia }: { licencia: Licencia }) {
    const [editOpen, setEditOpen] = useState(false);
    const [claveOpen, setClaveOpen] = useState(false);
    const [detalleOpen, setDetalleOpen] = useState(false);
    const { can } = usePermissions();
    const acciones = useLicenciaActions(licencia);
    const activa = licencia.estado;

    return (
        <>
            <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <KeyRound className="size-5" />
                </div>

                <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate text-sm font-semibold">{nombreSoftware(licencia)}</h4>
                        <Badge variant={activa ? 'default' : 'destructive'} className="shrink-0">
                            {activa ? 'Activa' : 'Inactiva'}
                        </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <VigenciaBadge vigencia={licencia.vigencia} />
                        <span className="text-xs text-muted-foreground">{textoVencimiento(licencia)}</span>
                    </div>
                    <PuestosUso usados={licencia.instalaciones_count ?? 0} total={licencia.cantidad_puestos} />
                </div>
            </div>

            <div className="mt-3 flex gap-2">
                <Button variant="outline" size="sm" className="h-8 flex-1" onClick={() => setDetalleOpen(true)}>
                    <Eye className="mr-1 h-3 w-3" />
                    Detalles
                </Button>
                {activa && can('inventario.licencias.editar') && (
                    <Button variant="outline" size="sm" className="h-8 flex-1" onClick={() => setEditOpen(true)}>
                        <Pencil className="mr-1 h-3 w-3" />
                        Editar
                    </Button>
                )}
                {licencia.tiene_clave && can('inventario.licencias.ver-clave') && (
                    <Button variant="outline" size="sm" className="h-8 flex-1" onClick={() => setClaveOpen(true)}>
                        <KeyRound className="mr-1 h-3 w-3" />
                        Clave
                    </Button>
                )}
                {can('inventario.licencias.cambiar-estado') && (
                    <Button
                        variant="outline"
                        size="sm"
                        className={`h-8 flex-1 ${activa ? 'text-yellow-600' : 'text-green-600'}`}
                        onClick={acciones.cambiarEstado}
                    >
                        <Power className="mr-1 h-3 w-3" />
                        {activa ? 'Desactivar' : 'Activar'}
                    </Button>
                )}
                {!activa && can('inventario.licencias.eliminar') && (
                    <Button variant="outline" size="sm" className="h-8 flex-1 text-red-600" onClick={acciones.eliminar}>
                        <Trash2 className="mr-1 h-3 w-3" />
                        Eliminar
                    </Button>
                )}
            </div>

            <LicenciaFormDialog open={editOpen} onOpenChange={setEditOpen} licencia={licencia} />
            {detalleOpen && <LicenciaDetalleDialog licencia={licencia} open={detalleOpen} onOpenChange={setDetalleOpen} />}
            {claveOpen && <VerClaveDialog licencia={licencia} open={claveOpen} onOpenChange={setClaveOpen} />}
        </>
    );
}
