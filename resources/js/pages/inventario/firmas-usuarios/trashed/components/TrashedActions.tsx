import { RotateCw, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useConfirmStore } from '@/stores/useConfirmStore';
import { router } from '@inertiajs/react';
import { useState } from 'react';
import { usePermissions } from '@/hooks/use-permissions';
import inventario from '@/routes/inventario';
import { FirmaUsuario } from '../../types';

interface Props {
    firma: FirmaUsuario;
    onUpdate?: () => void;
}

export default function TrashedActions({ firma, onUpdate }: Props) {
    const [menuOpen, setMenuOpen] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const handleRestore = () => {
        setMenuOpen(false);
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
        <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem
                    onSelect={(e) => {
                        e.preventDefault();
                        handleRestore();
                    }}
                    disabled={!can('inventario.firmas-usuarios.restaurar')}
                >
                    <RotateCw className="mr-2 h-4 w-4" />
                    Restaurar
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}