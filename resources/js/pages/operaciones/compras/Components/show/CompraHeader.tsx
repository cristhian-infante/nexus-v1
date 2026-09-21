// pages/operaciones/compras/Components/show/CompraHeader.tsx

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  Building2,
  ShoppingCart,
  Hash,
  TrendingUp,
  CheckCircle2,
  Clock,
  XCircle,
  Truck,
  CreditCard,
  FileSearch,
} from "lucide-react";
import { Compra } from "../../types/compra";
import { formatFecha, formatMonto, simboloMoneda } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface Props {
  compra: Compra;
}

const ESTADO_STYLES: Record<
  Compra["estado_compra"],
  { badge: string; dot: string; icon: typeof CheckCircle2 }
> = {
  COTIZANDO: { badge: "bg-slate-50 text-slate-700 border-slate-200", dot: "bg-slate-500", icon: FileSearch },
  APROBADA: { badge: "bg-blue-50 text-blue-700 border-blue-200", dot: "bg-blue-500", icon: CheckCircle2 },
  PENDIENTE_PAGO: { badge: "bg-amber-50 text-amber-700 border-amber-200", dot: "bg-amber-500", icon: Clock },
  PAGADA: { badge: "bg-violet-50 text-violet-700 border-violet-200", dot: "bg-violet-500", icon: CreditCard },
  RECIBIDA: { badge: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "bg-emerald-500", icon: Truck },
  CANCELADA: { badge: "bg-rose-50 text-rose-700 border-rose-200", dot: "bg-rose-500", icon: XCircle },
};

const ESTADO_LABEL: Record<Compra["estado_compra"], string> = {
  COTIZANDO: "Cotizando",
  APROBADA: "Aprobada",
  PENDIENTE_PAGO: "Pendiente de pago",
  PAGADA: "Pagada",
  RECIBIDA: "Recibida",
  CANCELADA: "Cancelada",
};

const TIPO_COMPRA_LABEL: Record<string, string> = {
  DIRECTA: "Compra directa",
  CONCURSO: "Concurso",
  LICITACION: "Licitación",
  ALQUILER: "Alquiler",
};

export function CompraHeader({ compra }: Props) {
  const estilo = ESTADO_STYLES[compra.estado_compra];
  const IconEstado = estilo.icon;
  const label = ESTADO_LABEL[compra.estado_compra];
  const moneda = simboloMoneda(compra.moneda);
  const esUSD = compra.moneda === "USD";

  return (
    <Card className="overflow-hidden">
      <div className={cn("h-1 w-full", estilo.dot)} />

      <CardContent className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-6">
          {/* ============ Izquierda ============ */}
          <div className="min-w-0 flex-1 space-y-3.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight">
                {compra.numero_compra}
              </h1>

              <Badge
                variant="outline"
                className={cn("gap-1.5 border font-medium", estilo.badge)}
              >
                <IconEstado className="size-3" />
                {label}
              </Badge>

              {compra.tipo_compra && (
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {TIPO_COMPRA_LABEL[compra.tipo_compra] ?? compra.tipo_compra}
                </span>
              )}

              {esUSD && (
                <Badge variant="secondary" className="gap-1 text-[11px]">
                  <TrendingUp className="size-3" />
                  USD
                </Badge>
              )}
            </div>

            {/* Metadata */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="size-3.5 text-muted-foreground" />
                <span className="font-medium">{compra.proveedor}</span>
              </span>

              <Separator orientation="vertical" className="h-3.5" />

              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <Calendar className="size-3.5" />
                {formatFecha(compra.fecha_compra)}
              </span>

              {compra.orden_compra && (
                <>
                  <Separator orientation="vertical" className="h-3.5" />
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <Hash className="size-3.5" />
                    OC: <span className="font-medium text-foreground">{compra.orden_compra}</span>
                  </span>
                </>
              )}

              {compra.factura_numero && (
                <>
                  <Separator orientation="vertical" className="h-3.5" />
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <ShoppingCart className="size-3.5" />
                    Factura: <span className="font-medium text-foreground">{compra.factura_numero}</span>
                  </span>
                </>
              )}
            </div>

            {/* TC */}
            {esUSD && compra.tipo_cambio && (
              <div className="inline-flex items-center gap-1.5 rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                <TrendingUp className="size-3.5" />
                TC aplicado:{" "}
                <span className="font-medium text-foreground tabular-nums">
                  {compra.tipo_cambio.venta ?? compra.tipo_cambio.compra}
                </span>
              </div>
            )}
          </div>

          {/* ============ Derecha: total ============ */}
          <div className="flex shrink-0 flex-col items-end gap-1.5 rounded-lg bg-muted/40 px-5 py-3">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Total
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-medium text-muted-foreground">
                {moneda}
              </span>
              <span className="text-3xl font-bold tabular-nums tracking-tight">
                {formatMonto(compra.total)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}