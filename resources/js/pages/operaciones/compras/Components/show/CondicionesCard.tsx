// pages/operaciones/compras/Components/show/CondicionesCard.tsx

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CardIcon } from "@/components/ui/card-icon";
import { Field } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";
import {
  ShoppingBag,
  CreditCard,
  CalendarClock,
  ShieldCheck,
  MessageSquareText,
  CalendarCheck,
} from "lucide-react";
import { Compra } from "../../types/compra";
import { formatFecha } from "@/lib/formatters";

interface Props {
  compra: Compra;
}

const TIPO_LABEL: Record<string, string> = {
  DIRECTA: "Compra directa",
  CONCURSO: "Concurso",
  LICITACION: "Licitación",
  ALQUILER: "Alquiler",
};

export function CondicionesCard({ compra }: Props) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardIcon icon={ShieldCheck} title="Condiciones comerciales" />
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4">
          <Field
            icon={ShoppingBag}
            label="Tipo compra"
            value={TIPO_LABEL[compra.tipo_compra] ?? compra.tipo_compra}
          />
          <Field icon={CreditCard} label="Forma de pago" value={compra.forma_pago} />
          <Field icon={CalendarClock} label="Días crédito" value={compra.dias_credito} mono />
          <Field icon={ShieldCheck} label="Garantía (meses)" value={compra.garantia_meses} mono />

          <Field
            icon={CalendarClock}
            label="Entrega estimada"
            value={formatFecha(compra.fecha_entrega_estimada)}
          />
          <Field
            icon={CalendarCheck}
            label="Entrega real"
            value={formatFecha(compra.fecha_entrega_real)}
          />
        </div>

        {compra.condiciones_garantia && (
          <>
            <Separator />
            <Field
              icon={ShieldCheck}
              label="Condiciones de garantía"
              value={
                <span className="font-normal text-muted-foreground">
                  {compra.condiciones_garantia}
                </span>
              }
            />
          </>
        )}

        {compra.observaciones && (
          <>
            <Separator />
            <Field
              icon={MessageSquareText}
              label="Observaciones"
              value={
                <span className="font-normal text-muted-foreground">
                  {compra.observaciones}
                </span>
              }
            />
          </>
        )}
      </CardContent>
    </Card>
  );
}