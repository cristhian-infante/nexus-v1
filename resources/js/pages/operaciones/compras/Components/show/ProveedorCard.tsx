// pages/operaciones/compras/Components/show/ProveedorCard.tsx

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CardIcon } from "@/components/ui/card-icon";
import { Field } from "@/components/ui/field";
import { Building2, User, Phone } from "lucide-react";
import { Compra } from "../../types/compra";

interface Props {
  compra: Compra;
}

export function ProveedorCard({ compra }: Props) {
  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardIcon icon={Building2} title="Proveedor" />
      </CardHeader>

      <CardContent className="grid grid-cols-2 gap-x-6 gap-y-5">
        <Field
          icon={Building2}
          label="Razón social"
          value={compra.proveedor}
          className="col-span-full"
        />
        <Field icon={User} label="Contacto" value={compra.proveedor_contacto} />
        <Field icon={Phone} label="Teléfono" value={compra.proveedor_telefono} mono />
      </CardContent>
    </Card>
  );
}