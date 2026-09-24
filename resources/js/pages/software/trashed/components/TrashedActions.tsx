// resources/js/pages/software/trashed/components/TrashedActions.tsx
import { RotateCw, Trash2, MoreHorizontal } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { usePermissions } from '@/hooks/use-permissions';
import type { Software } from '../../types';
import { useTipoSoftware } from '../../hooks/use-tipo-software';
import { useSoftwareActions } from '../../hooks/use-software-actions';

interface Props {
    item: Software;
    onUpdate?: () => void;
}

export default function TrashedActions({ item, onUpdate }: Props) {
    const [menuOpen, setMenuOpen] = useState(false);
    const { can } = usePermissions();
    const { permiso } = useTipoSoftware();
    const acciones = useSoftwareActions(item, onUpdate);

    const ejecutar = (accion: () => void) => (e: Event) => {
        e.preventDefault();
        setMenuOpen(false);
        accion();
    };

    return (
        <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={ejecutar(acciones.restaurar)} disabled={!can(permiso('restaurar'))}>
                    <RotateCw className="mr-2 h-4 w-4" />
                    Restaurar
                </DropdownMenuItem>
                <DropdownMenuItem
                    onSelect={ejecutar(acciones.eliminarDefinitivo)}
                    className="text-red-600"
                    disabled={!can(permiso('eliminar-definitivo'))}
                >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Eliminar definitivamente
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
