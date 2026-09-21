import { Pencil, Power, Trash2, MoreHorizontal } from 'lucide-react';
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
import FirmaUsuarioFormDialog from './FirmaUsuarioFormDialog';
import { FirmaUsuario } from '../types';

interface Props {
    firma: FirmaUsuario;
    onUpdate?: () => void;
}

export default function Actions({ firma, onUpdate }: Props) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const confirm = useConfirmStore((state) => state.confirm);
    const { can } = usePermissions();

    const handleToggleEstado = () => {
        setMenuOpen(false);
        confirm({
            icon: firma.activo ? 'warning' : 'info',
            title: firma.activo ? 'Desactivar firma' : 'Activar firma',
            message: `¿Estás seguro de ${firma.activo ? 'desactivar' : 'activar'} la firma de "${firma.nombre_mostrar}"?`,
            onConfirm: () =>
                router.patch(
                    inventario.firmasUsuarios.cambiarEstado(firma.id).url,
                    {},
                    { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
                ),
        });
    };

    const handleDelete = () => {
        setMenuOpen(false);
        confirm({
            icon: 'warning',
            title: 'Enviar a papelera',
            message: `¿Enviar la firma de "${firma.nombre_mostrar}" a la papelera? Podrás restaurarla después.`,
            onConfirm: () =>
                router.delete(
                    inventario.firmasUsuarios.destroy(firma.id).url,
                    { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
                ),
        });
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
                        onSelect={(e) => {
                            e.preventDefault();
                            setMenuOpen(false);
                            setTimeout(() => setEditOpen(true), 50);
                        }}
                        disabled={!can('inventario.firmas-usuarios.editar')}
                    >
                        <Pencil className="mr-2 h-4 w-4" />
                        Editar
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onSelect={(e) => {
                            e.preventDefault();
                            handleToggleEstado();
                        }}
                        className={firma.activo ? 'text-yellow-600' : 'text-green-600'}
                        disabled={!can('inventario.firmas-usuarios.cambiar-estado')}
                    >
                        <Power className="mr-2 h-4 w-4" />
                        {firma.activo ? 'Desactivar' : 'Activar'}
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onSelect={(e) => {
                            e.preventDefault();
                            handleDelete();
                        }}
                        className="text-red-600"
                        disabled={!can('inventario.firmas-usuarios.eliminar')}
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Enviar a papelera
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <FirmaUsuarioFormDialog
                open={editOpen}
                onOpenChange={setEditOpen}
                firma={firma}
                onSuccess={() => onUpdate?.()}
            />
        </>
    );
}