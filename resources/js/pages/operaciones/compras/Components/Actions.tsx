// resources/js/pages/operaciones/compras/components/Actions.tsx

import { Pencil, Trash2, RotateCcw, Eye, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useConfirmStore } from "@/stores/useConfirmStore";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { usePermissions } from "@/hooks/use-permissions";
import operaciones from "@/routes/operaciones";
import { Compra } from "../types/compra";

interface ActionsProps {
  compra: Compra;
  onUpdate?: () => void;
  variant?: "default" | "trashed";
}

const ESTADOS_ELIMINABLES: Compra["estado_compra"][] = ["CANCELADA"];

export default function Actions({
  compra,
  onUpdate,
  variant = "default",
}: ActionsProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const confirm = useConfirmStore((state) => state.confirm);
  const { can } = usePermissions();

  const esEliminable = ESTADOS_ELIMINABLES.includes(compra.estado_compra);

  // ============ Acciones comunes ============
  const handleView = () => {
    setMenuOpen(false);
    router.visit(operaciones.compras.show(String(compra.numero_compra)));
  };

  const handleEdit = () => {
    setMenuOpen(false);
    router.visit(operaciones.compras.edit(String(compra.numero_compra)));
  };

  // ============ Acciones para índice normal ============
  const handleDelete = () => {
    setMenuOpen(false);
    confirm({
      icon: "warning",
      title: "Eliminar compra",
      message: `¿Estás seguro de eliminar "${compra.numero_compra}"? Los datos se almacenarán en la papelera.`,
      onConfirm: () => {
        router.delete(operaciones.compras.destroy(String(compra.numero_compra)), {
          preserveScroll: true,
          preserveState: true,
          onSuccess: () => onUpdate?.(),
        });
      },
    });
  };

  // ============ Acciones para papelera ============
  const handleRestore = () => {
    setMenuOpen(false);
    confirm({
      icon: "info",
      title: "Restaurar compra",
      message: `¿Restaurar "${compra.numero_compra}"? Volverá al listado principal.`,
      onConfirm: () => {
        router.post(
          operaciones.compras.restore(String(compra.numero_compra)),
          {},
          {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => onUpdate?.(),
          }
        );
      },
    });
  };

  const handleForceDelete = () => {
    setMenuOpen(false);
    confirm({
      icon: "warning",
      title: "Eliminar permanentemente",
      message: `Esta acción NO se puede deshacer. Se eliminará "${compra.numero_compra}" y todos sus items definitivamente.`,
      onConfirm: () => {
        router.delete(
          operaciones.compras.forceDelete(String(compra.numero_compra)),
          {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => onUpdate?.(),
          }
        );
      },
    });
  };

  return (
    <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        {variant === "default" && (
          <>
            <DropdownMenuItem
              onSelect={(e) => {
                e.preventDefault();
                handleEdit();
              }}
              disabled={!can("operaciones.compras.editar")}
            >
              <Pencil className="mr-2 h-4 w-4" />
              Editar
            </DropdownMenuItem>

            {esEliminable && (
              <DropdownMenuItem
                onSelect={(e) => {
                  e.preventDefault();
                  handleDelete();
                }}
                className="text-red-600 focus:text-red-600"
                disabled={!can("operaciones.compras.eliminar")}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Eliminar
              </DropdownMenuItem>
            )}
          </>
        )}

        {variant === "trashed" && (
          <>

            <DropdownMenuItem
              onSelect={(e) => {
                e.preventDefault();
                handleRestore();
              }}
              disabled={!can("operaciones.compras.restaurar")}
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Restaurar
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onSelect={(e) => {
                e.preventDefault();
                handleForceDelete();
              }}
              className="text-red-600 focus:text-red-600"
              disabled={!can("operaciones.compras.eliminar")}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Eliminar permanentemente
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}