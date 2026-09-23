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
        <FormField label="Número de documento" htmlFor="numero_documento" error={errors.numero_documento} required>
          <Input
            id="numero_documento"
            value={data.numero_documento}
            onChange={(e) => setData('numero_documento', e.target.value)}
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


      </CardContent>
    </Card>
  );
}