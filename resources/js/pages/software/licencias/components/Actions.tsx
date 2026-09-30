// resources/js/pages/software/licencias/components/Actions.tsx
import { useState } from 'react';
import { Eye, KeyRound, MoreHorizontal, Pencil, Power, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { usePermissions } from '@/hooks/use-permissions';
import type { Licencia } from '../types';
import { useLicenciaActions } from '../hooks/use-licencia-actions';
import LicenciaFormDialog from './LicenciaFormDialog';
import { LicenciaDetalleDialog } from './LicenciaDetalleDialog';
import { VerClaveDialog } from './VerClaveDialog';

export default function Actions({ licencia }: { licencia: Licencia }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const [claveOpen, setClaveOpen] = useState(false);
    const [detalleOpen, setDetalleOpen] = useState(false);
    const { can } = usePermissions();
    const acciones = useLicenciaActions(licencia);

    // Cierra el menú antes de abrir un diálogo para que Radix no pelee por el foco
    const ejecutar = (accion: () => void) => (e: Event) => {
        e.preventDefault();
        setMenuOpen(false);
        setTimeout(accion, 50);
    };

    return (
        <>
            <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0" aria-label="Acciones">
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={ejecutar(() => setDetalleOpen(true))}>
                        <Eye className="mr-2 h-4 w-4" />
                        Ver detalles
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={ejecutar(() => setEditOpen(true))} disabled={!can('inventario.licencias.editar')}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Editar
                    </DropdownMenuItem>
                    {licencia.tiene_clave && (
                        <DropdownMenuItem onSelect={ejecutar(() => setClaveOpen(true))} disabled={!can('inventario.licencias.ver-clave')}>
                            <KeyRound className="mr-2 h-4 w-4" />
                            Ver clave
                        </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                        onSelect={ejecutar(acciones.cambiarEstado)}
                        className={licencia.estado ? 'text-yellow-600' : 'text-green-600'}
                        disabled={!can('inventario.licencias.cambiar-estado')}
                    >
                        <Power className="mr-2 h-4 w-4" />
                        {licencia.estado ? 'Desactivar' : 'Activar'}
                    </DropdownMenuItem>
                    {!licencia.estado && (
                        <DropdownMenuItem onSelect={ejecutar(acciones.eliminar)} className="text-red-600" disabled={!can('inventario.licencias.eliminar')}>
                            <Trash2 className="mr-2 h-4 w-4" />
                            Eliminar
                        </DropdownMenuItem>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>

            <LicenciaFormDialog open={editOpen} onOpenChange={setEditOpen} licencia={licencia} />
            {detalleOpen && <LicenciaDetalleDialog licencia={licencia} open={detalleOpen} onOpenChange={setDetalleOpen} />}
            {claveOpen && <VerClaveDialog licencia={licencia} open={claveOpen} onOpenChange={setClaveOpen} />}
        </>
    );
}
