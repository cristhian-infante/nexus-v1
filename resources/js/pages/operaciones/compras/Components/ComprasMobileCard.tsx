// pages/operaciones/compras/Components/CompraMobileCard.tsx

import { router } from "@inertiajs/react";
import {
  ShoppingCart,
  Pencil,
  Trash2,
  Eye,
  Calendar,
  Package,
  RotateCcw,
  Building2,
  UserPlus,
  UserCog,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { usePermissions } from "@/hooks/use-permissions";
import { useConfirmStore } from "@/stores/useConfirmStore";
import operaciones from "@/routes/operaciones";
import { Compra } from "../types/compra";
import { formatFecha, formatMonto, simboloMoneda } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface Props {
  compra: Compra;
  onUpdate?: () => void;
  variant?: "default" | "trashed";
}

const ESTADO_BADGE: Record<string, string> = {
  COTIZANDO: "bg-slate-100 text-slate-700 border-slate-200",
  APROBADA: "bg-blue-100 text-blue-700 border-blue-200",
  PENDIENTE_PAGO: "bg-amber-100 text-amber-700 border-amber-200",
  PAGADA: "bg-violet-100 text-violet-700 border-violet-200",
  RECIBIDA: "bg-emerald-100 text-emerald-700 border-emerald-200",
  CANCELADA: "bg-rose-100 text-rose-700 border-rose-200",
};

const ESTADO_LABEL: Record<string, string> = {
  COTIZANDO: "Cotizando",
  APROBADA: "Aprobada",
  PENDIENTE_PAGO: "Pendiente de pago",
  PAGADA: "Pagada",
  RECIBIDA: "Recibida",
  CANCELADA: "Cancelada",
};

const ESTADOS_ELIMINABLES: Compra["estado_compra"][] = ["CANCELADA"];

export function CompraMobileCard({
  compra,
  onUpdate,
  variant = "default",
}: Props) {
  const confirm = useConfirmStore((state) => state.confirm);
  const { can } = usePermissions();

  const moneda = simboloMoneda(compra.moneda);
  const esEliminable = ESTADOS_ELIMINABLES.includes(compra.estado_compra);
  const esTrashed = variant === "trashed";

  const canEdit = can("operaciones.compras.editar");
  const canDelete = can("operaciones.compras.eliminar");
  const canRestore = can("operaciones.compras.restaurar");
  const canForceDelete = can("operaciones.compras.eliminar-definitivo");

  // ✅ Relaciones (con fallback a null)
  const creador = compra.creador;
  const actualizador = compra.actualizador;
  const eliminador = compra.eliminador;

  const handleView = () => {
    router.visit(operaciones.compras.show(String(compra.numero_compra)));
  };

  const handleEdit = () => {
    router.visit(operaciones.compras.edit(String(compra.numero_compra)));
  };

  const handleDelete = () => {
    confirm({
      icon: "warning",
      title: "Eliminar compra",
      message: `¿Estás seguro de eliminar "${compra.numero_compra}"? Se enviará a la papelera.`,
      onConfirm: () =>
        router.delete(operaciones.compras.destroy(String(compra.numero_compra)), {
          preserveScroll: true,
          preserveState: true,
          onSuccess: () => onUpdate?.(),
        }),
    });
  };

  const handleRestore = () => {
    confirm({
      icon: "info",
      title: "Restaurar compra",
      message: `¿Restaurar "${compra.numero_compra}"? Volverá al listado principal.`,
      onConfirm: () =>
        router.post(
          operaciones.compras.restore(String(compra.numero_compra)),
          {},
          { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
        ),
    });
  };

  const handleForceDelete = () => {
    confirm({
      icon: "warning",
      title: "Eliminar permanentemente",
      message: `Esta acción NO se puede deshacer. Se eliminará "${compra.numero_compra}" y todos sus ítems definitivamente.`,
      onConfirm: () =>
        router.delete(
          operaciones.compras.forceDelete(String(compra.numero_compra)),
          { preserveScroll: true, preserveState: true, onSuccess: () => onUpdate?.() }
        ),
    });
  };

  return (
    <>
      {/* Cabecera */}
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-md",
            esTrashed
              ? "bg-rose-100 text-rose-700 dark:bg-rose-950/40"
              : "bg-primary/10 text-primary"
          )}
        >
          <ShoppingCart className="size-5" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h4 className="truncate text-sm font-semibold">
              {compra.numero_compra}
            </h4>

            <Badge
              variant="outline"
              className={cn(
                "shrink-0 border font-medium",
                ESTADO_BADGE[compra.estado_compra] ?? "bg-gray-100 text-gray-600"
              )}
            >
              {ESTADO_LABEL[compra.estado_compra] ?? compra.estado_compra}
            </Badge>
          </div>

          <p className="mt-0.5 inline-flex items-center gap-1 truncate text-xs text-muted-foreground">
            <Building2 className="size-3 shrink-0" />
            {compra.proveedor}
          </p>
        </div>
      </div>

      {/* Metadata */}
      <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
        <div className="inline-flex items-center gap-1.5 text-muted-foreground">
          <Calendar className="size-3.5 shrink-0" />
          <span>{formatFecha(compra.fecha_compra)}</span>
        </div>

        <div className="inline-flex items-center gap-1.5 text-muted-foreground">
          <Package className="size-3.5 shrink-0" />
          <span>
            {compra.items_count ?? 0}{" "}
            {compra.items_count === 1 ? "ítem" : "ítems"}
          </span>
        </div>

        <div className="col-span-2 inline-flex items-baseline gap-1.5">
          <span className="text-muted-foreground">Total:</span>
          <span className="font-semibold tabular-nums">
            {moneda} {formatMonto(compra.total)}
          </span>
        </div>

        {/* Fecha de eliminación (solo en papelera) */}
        {esTrashed && compra.deleted_at && (
          <div className="col-span-2 mt-1 rounded-md bg-rose-50 px-2 py-1 text-[11px] text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
            Eliminada el {formatFecha(compra.deleted_at)}
            {eliminador?.name && ` · por ${eliminador.name}`}
          </div>
        )}
      </div>

      {/* Auditoría (Index) */}
      {!esTrashed && (creador || actualizador) && (
        <div className="mt-3 space-y-1 border-t pt-2 text-[11px] text-muted-foreground">
          {creador?.name && (
            <div className="inline-flex items-center gap-1.5">
              <UserPlus className="size-3 shrink-0" />
              <span>
                Creado por{" "}
                <span className="font-medium text-foreground">
                  {creador.name}
                </span>
              </span>
            </div>
          )}

          {actualizador?.name && (
            <div className="inline-flex items-center gap-1.5">
              <UserCog className="size-3 shrink-0" />
              <span>
                Actualizado por{" "}
                <span className="font-medium text-foreground">
                  {actualizador.name}
                </span>
              </span>
            </div>
          )}
        </div>
      )}

      {/* Acciones */}
      <div className="mt-3 flex gap-2">
        {variant === "default" && (
          <>
            <Button
              variant="outline"
              size="sm"
              className="h-8 flex-1"
              onClick={handleView}
            >
              <Eye className="mr-1 h-3 w-3" />
              Ver
            </Button>

            {canEdit && (
              <Button
                variant="outline"
                size="sm"
                className="h-8 flex-1"
                onClick={handleEdit}
              >
                <Pencil className="mr-1 h-3 w-3" />
                Editar
              </Button>
            )}

            {canDelete && esEliminable && (
              <Button
                variant="outline"
                size="sm"
                className="h-8 flex-1 text-red-600"
                onClick={handleDelete}
              >
                <Trash2 className="mr-1 h-3 w-3" />
                Eliminar
              </Button>
            )}
          </>
        )}

        {variant === "trashed" && (
          <>
            {canRestore && (
              <Button
                variant="outline"
                size="sm"
                className="h-8 flex-1"
                onClick={handleRestore}
              >
                <RotateCcw className="mr-1 h-3 w-3" />
                Restaurar
              </Button>
            )}

            {canForceDelete && (
              <Button
                variant="outline"
                size="sm"
                className="h-8 flex-1 text-red-600"
                onClick={handleForceDelete}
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