// pages/operaciones/compras/Components/show/DatosGeneralesCard.tsx

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CardIcon } from "@/components/ui/card-icon";
import { Field } from "@/components/ui/field";
import {
  Hash,
  Calendar,
  FileText,
  ClipboardList,
  Truck,
  CheckCircle2,
  Info,
} from "lucide-react";
import { Compra } from "../../types/compra";
import { formatFecha } from "@/lib/formatters";

interface Props {
  compra: Compra;
}

export function DatosGeneralesCard({ compra }: Props) {
  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardIcon icon={Info} title="Datos generales" />
      </CardHeader>

      <CardContent className="grid grid-cols-2 gap-x-6 gap-y-5">
        <Field icon={Hash} label="N° Compra" value={compra.numero_compra} mono />
        <Field icon={Calendar} label="Fecha compra" value={formatFecha(compra.fecha_compra)} />
        <Field icon={ClipboardList} label="Orden de compra" value={compra.orden_compra} mono />
        <Field icon={FileText} label="N° Factura" value={compra.factura_numero} mono />
        <Field icon={Calendar} label="Fecha factura" value={formatFecha(compra.factura_fecha)} />
        <Field icon={Truck} label="Entrega estimada" value={formatFecha(compra.fecha_entrega_estimada)} />
        <Field icon={CheckCircle2} label="Entrega real" value={formatFecha(compra.fecha_entrega_real)} />
      </CardContent>
    </Card>
  );
}