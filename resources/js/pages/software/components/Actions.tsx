// resources/js/pages/software/components/Actions.tsx
import { Pencil, Power, Trash2, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useState } from 'react';
import { usePermissions } from '@/hooks/use-permissions';
import type { Software } from '../types';
import { useTipoSoftware } from '../hooks/use-tipo-software';
import { useSoftwareActions } from '../hooks/use-software-actions';
import SoftwareFormDialog from './SoftwareFormDialog';

interface Props {
    item: Software;
    onUpdate?: () => void;
}

export default function Actions({ item, onUpdate }: Props) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const { can } = usePermissions();
    const { permiso } = useTipoSoftware();
    const acciones = useSoftwareActions(item, onUpdate);

    const ejecutar = (accion: () => void) => (e: Event) => {
        e.preventDefault();
        setMenuOpen(false);
        accion();
    };

    return (
        <>
            <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem
                        onSelect={ejecutar(() => setTimeout(() => setEditOpen(true), 50))}
                        disabled={!can(permiso('editar'))}
                    >
                        <Pencil className="mr-2 h-4 w-4" />
                        Editar
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onSelect={ejecutar(acciones.cambiarEstado)}
                        className={item.estado ? 'text-yellow-600' : 'text-green-600'}
                        disabled={!can(permiso('cambiar-estado'))}
                    >
                        <Power className="mr-2 h-4 w-4" />
                        {item.estado ? 'Desactivar' : 'Activar'}
                    </DropdownMenuItem>

                    {!item.estado && (
                        <DropdownMenuItem
                            onSelect={ejecutar(acciones.eliminar)}
                            className="text-red-600"
                            disabled={!can(permiso('eliminar'))}
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Eliminar
                        </DropdownMenuItem>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>

            <SoftwareFormDialog open={editOpen} onOpenChange={setEditOpen} item={item} onSuccess={() => onUpdate?.()} />
        </>
    );
}
