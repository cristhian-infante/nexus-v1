// pages/operaciones/compras/Components/show/MontosCard.tsx

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CardIcon } from "@/components/ui/card-icon";
import { Field } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";
import { Coins, TrendingUp, Calculator, Percent } from "lucide-react";
import { Compra } from "../../types/compra";
import { formatMonto, simboloMoneda } from "@/lib/formatters";

interface Props {
  compra: Compra;
}

export function MontosCard({ compra }: Props) {
  const moneda = simboloMoneda(compra.moneda);
  const tc = compra.tipo_cambio
    ? `C: ${compra.tipo_cambio.compra} / V: ${compra.tipo_cambio.venta}`
    : null;

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardIcon icon={Coins} title="Montos" />
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-x-6 gap-y-5">
          <Field icon={Coins} label="Moneda" value={compra.moneda} />
          <Field icon={TrendingUp} label="Tipo de cambio" value={tc} mono />
          <Field
            icon={Calculator}
            label="Subtotal"
            value={`${moneda} ${formatMonto(compra.subtotal)}`}
            mono
          />
          <Field
            icon={Percent}
            label="IGV"
            value={`${moneda} ${formatMonto(compra.igv)}`}
            mono
          />
        </div>

        <Separator />

        <div className="flex items-baseline justify-between rounded-md bg-muted/50 px-3 py-2.5">
          <span className="text-sm font-semibold">Total</span>
          <span className="text-xl font-bold tabular-nums">
            {moneda} {formatMonto(compra.total)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}