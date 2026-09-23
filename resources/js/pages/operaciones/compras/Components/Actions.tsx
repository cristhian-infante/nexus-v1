// resources/js/pages/operaciones/compras/components/Actions.tsx

import { useState } from "react";
import { router } from "@inertiajs/react";
import { Eye, MoreHorizontal, Pencil, RotateCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useConfirmStore } from "@/stores/useConfirmStore";
import { usePermissions } from "@/hooks/use-permissions";
import operaciones from "@/routes/operaciones";
import { Compra } from "../types/compra";

interface ActionsProps {
  compra: Compra;
  onUpdate?: () => void;
  variant?: "default" | "trashed";
}

const OPCIONES = {
  preserveScroll: true,
  preserveState: true,
};

export default function Actions({ compra, onUpdate, variant = "default" }: ActionsProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const confirm = useConfirmStore((state) => state.confirm);
  const { can } = usePermissions();

  const numero = compra.numero_documento;

  // ============ Permisos (mismos nombres que el middleware del controlador) ============
  const puedeVer = can("operaciones.compras.ver-detalles");
  const puedeEditar = can("operaciones.compras.editar");
  const puedeEliminar = can("operaciones.compras.eliminar");
  const puedeRestaurar = can("operaciones.compras.restaurar");
  const puedeEliminarDefinitivo = can("operaciones.compras.eliminar-definitivo");

  const hayAccionesDefault = puedeVer || puedeEditar || puedeEliminar;
  const hayAccionesPapelera = puedeRestaurar || puedeEliminarDefinitivo;

  if (variant === "default" ? !hayAccionesDefault : !hayAccionesPapelera) return null;

  const ejecutar = (accion: () => void) => (e: Event) => {
    e.preventDefault();
    setMenuOpen(false);
    accion();
  };

  // ============ Índice ============
  const handleView = () => router.visit(operaciones.compras.show(numero));

  const handleEdit = () => router.visit(operaciones.compras.edit(numero));

  const handleDelete = () =>
    confirm({
      icon: "warning",
      title: "Eliminar compra",
      message: `¿Enviar la compra "${numero}" a la papelera? Podrás restaurarla después.`,
      onConfirm: () =>
        router.delete(operaciones.compras.destroy(numero), {
          ...OPCIONES,
          onSuccess: () => onUpdate?.(),
        }),
    });

  // ============ Papelera ============
  const handleRestore = () =>
    confirm({
      icon: "info",
      title: "Restaurar compra",
      message: `¿Restaurar la compra "${numero}"? Volverá al listado principal.`,
      onConfirm: () =>
        router.post(operaciones.compras.restore(numero), {}, {
          ...OPCIONES,
          onSuccess: () => onUpdate?.(),
        }),
    });

  const handleForceDelete = () =>
    confirm({
      icon: "warning",
      title: "Eliminar permanentemente",
      message: `Esta acción no se puede deshacer. Se eliminará la compra "${numero}" junto con sus equipos vinculados y sus documentos.`,
      onConfirm: () =>
        router.delete(operaciones.compras.forceDelete(numero), {
          ...OPCIONES,
          onSuccess: () => onUpdate?.(),
        }),
    });

  return (
    <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0" aria-label={`Acciones de ${numero}`}>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-52">
        {variant === "default" && (
          <>
            {puedeVer && (
              <DropdownMenuItem onSelect={ejecutar(handleView)}>
                <Eye className="mr-2 h-4 w-4" />
                Ver detalle
              </DropdownMenuItem>
            )}

            {puedeEditar && (
              <DropdownMenuItem onSelect={ejecutar(handleEdit)}>
                <Pencil className="mr-2 h-4 w-4" />
                Editar
              </DropdownMenuItem>
            )}

            {puedeEliminar && (
              <>
                {(puedeVer || puedeEditar) && <DropdownMenuSeparator />}
                <DropdownMenuItem
                  onSelect={ejecutar(handleDelete)}
                  className="text-red-600 focus:text-red-600"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Eliminar
                </DropdownMenuItem>
              </>
            )}
          </>
        )}

        {variant === "trashed" && (
          <>
            {puedeRestaurar && (
              <DropdownMenuItem onSelect={ejecutar(handleRestore)}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Restaurar
              </DropdownMenuItem>
            )}

            {puedeEliminarDefinitivo && (
              <>
                {puedeRestaurar && <DropdownMenuSeparator />}
                <DropdownMenuItem
                  onSelect={ejecutar(handleForceDelete)}
                  className="text-red-600 focus:text-red-600"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Eliminar permanentemente
                </DropdownMenuItem>
              </>
            )}
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}