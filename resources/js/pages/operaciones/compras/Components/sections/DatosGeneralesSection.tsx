// pages/operaciones/compras/Components/sections/DatosGeneralesSection.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/FormField";
import { CompraFormData } from "../../types/compra";

interface Props {
  data: CompraFormData;
  errors: Partial<Record<keyof CompraFormData, string>>;
  setData: <K extends keyof CompraFormData>(key: K, value: CompraFormData[K]) => void;
}

export function DatosGeneralesSection({ data, errors, setData }: Props) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle>Datos generales</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4">
        <FormField label="Número de compra" htmlFor="numero_compra" error={errors.numero_compra} required>
          <Input
            id="numero_compra"
            value={data.numero_compra}
            onChange={(e) => setData('numero_compra', e.target.value)}
          />
        </FormField>

        <FormField label="Fecha de compra" htmlFor="fecha_compra" error={errors.fecha_compra} required>
          <Input
            id="fecha_compra"
            type="date"
            value={data.fecha_compra}
            onChange={(e) => setData('fecha_compra', e.target.value)}
          />
        </FormField>

        <FormField label="Orden de compra" htmlFor="orden_compra" error={errors.orden_compra}>
          <Input
            id="orden_compra"
            value={data.orden_compra}
            onChange={(e) => setData('orden_compra', e.target.value)}
          />
        </FormField>

        <FormField label="Número de factura" htmlFor="factura_numero" error={errors.factura_numero}>
          <Input
            id="factura_numero"
            value={data.factura_numero}
            onChange={(e) => setData('factura_numero', e.target.value)}
          />
        </FormField>

        <FormField label="Fecha de factura" htmlFor="factura_fecha" error={errors.factura_fecha}>
          <Input
            id="factura_fecha"
            type="date"
            value={data.factura_fecha}
            onChange={(e) => setData('factura_fecha', e.target.value)}
          />
        </FormField>
      </CardContent>
    </Card>
  );
}