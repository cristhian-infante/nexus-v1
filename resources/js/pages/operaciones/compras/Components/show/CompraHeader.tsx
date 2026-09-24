// pages/operaciones/compras/Components/show/CompraHeader.tsx

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Laptop, ShoppingCart, TrendingUp } from "lucide-react";
import { Compra } from "../../types/compra";
import { formatFecha, formatMonto, simboloMoneda } from "@/lib/formatters";
import { tipoCompraLabel } from "./utils";
import { cn } from "@/lib/utils";

interface Props {
  compra: Compra;
}

export function CompraHeader({ compra }: Props) {
  const simbolo = simboloMoneda(compra.moneda);
  const cantidad = compra.items?.length ?? 0;
  const tc = compra.tipo_cambio;

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <div className="flex flex-col lg:flex-row">
        {/* Identidad */}
        <div className="flex flex-1 items-start gap-4 p-5">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <ShoppingCart className="size-6" />
          </div>

          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight">{compra.numero_documento}</h1>
              <Badge variant="secondary">{tipoCompraLabel(compra.tipo_compra)}</Badge>
              <Badge variant="outline">{compra.moneda}</Badge>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-3.5" />
                Comprado el <span className="font-medium text-foreground">{formatFecha(compra.fecha_compra)}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Laptop className="size-3.5" />
                <span className="font-medium text-foreground tabular-nums">{cantidad}</span>
                {cantidad === 1 ? "equipo" : "equipos"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5" />
                Registrado el {formatFecha(compra.created_at)}
              </span>
              {tc && (
                <span className="inline-flex items-center gap-1.5">
                  <TrendingUp className="size-3.5" />
                  TC compra <span className="font-medium text-foreground tabular-nums">{tc.compra}</span>
                  / venta <span className="font-medium text-foreground tabular-nums">{tc.venta}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Montos: única fuente de subtotal / IGV / total en la vista */}
        <div className="grid grid-cols-3 divide-x border-t bg-muted/30 lg:border-t-0 lg:border-l">
          <Monto label="Subtotal" simbolo={simbolo} valor={compra.subtotal} />
          <Monto label="IGV" simbolo={simbolo} valor={compra.igv} />
          <Monto label="Total" simbolo={simbolo} valor={compra.total} destacado />
        </div>
      </div>
    </Card>
  );
}

function Monto({
  label,
  simbolo,
  valor,
  destacado,
}: {
  label: string;
  simbolo: string;
  valor: string | number;
  destacado?: boolean;
}) {
  return (
    <div className={cn("flex flex-col justify-center gap-0.5 px-5 py-4 text-right", destacado && "bg-primary/5")}>
      <span className="text-xs text-muted-foreground">{label}</span>
      <span
        className={cn(
          "whitespace-nowrap tabular-nums",
          destacado ? "text-2xl font-bold tracking-tight" : "text-base font-semibold"
        )}
      >
        <span className="mr-1 text-sm font-medium text-muted-foreground">{simbolo}</span>
        {formatMonto(valor)}
      </span>
    </div>
  );
}