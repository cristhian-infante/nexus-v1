// pages/operaciones/compras/Components/sections/ProveedorSection.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/FormField";
import { CompraFormData } from "../../types/compra";

interface Props {
  data: CompraFormData;
  errors: Partial<Record<keyof CompraFormData, string>>;
  setData: <K extends keyof CompraFormData>(key: K, value: CompraFormData[K]) => void;
}

export function ProveedorSection({ data, errors, setData }: Props) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle>Proveedor</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4">
        <FormField label="Proveedor" htmlFor="proveedor" error={errors.proveedor} required>
          <Input
            id="proveedor"
            value={data.proveedor}
            onChange={(e) => setData('proveedor', e.target.value)}
          />
        </FormField>

        <FormField label="Contacto" htmlFor="proveedor_contacto" error={errors.proveedor_contacto}>
          <Input
            id="proveedor_contacto"
            value={data.proveedor_contacto}
            onChange={(e) => setData('proveedor_contacto', e.target.value)}
          />
        </FormField>

        <FormField label="Teléfono" htmlFor="proveedor_telefono" error={errors.proveedor_telefono}>
          <Input
            id="proveedor_telefono"
            type="tel"
            value={data.proveedor_telefono}
            onChange={(e) => setData('proveedor_telefono', e.target.value)}
          />
        </FormField>
      </CardContent>
    </Card>
  );
}