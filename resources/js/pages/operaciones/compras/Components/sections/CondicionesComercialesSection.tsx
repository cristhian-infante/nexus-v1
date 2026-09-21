// pages/operaciones/compras/Components/sections/CondicionesComercialesSection.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormField } from "@/components/shared/FormField";
import { CompraFormData } from "../../types/compra";
import { TIPO_COMPRA_OPTIONS, ESTADO_COMPRA_OPTIONS } from "../../constants/compra.constants";

interface Props {
  data: CompraFormData;
  errors: Partial<Record<keyof CompraFormData, string>>;
  setData: <K extends keyof CompraFormData>(key: K, value: CompraFormData[K]) => void;
}

export function CondicionesComercialesSection({ data, errors, setData }: Props) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle>Condiciones comerciales</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4">
        <FormField
          label="Tipo de compra"
          htmlFor="tipo_compra"
          error={errors.tipo_compra}
          required
        >
          <Select
            value={data.tipo_compra}
            onValueChange={(value) =>
              setData('tipo_compra', value as CompraFormData['tipo_compra'])
            }
          >
            <SelectTrigger id="tipo_compra" className="h-9 w-full">
              <SelectValue placeholder="Seleccione..." />
            </SelectTrigger>
            <SelectContent>
              {TIPO_COMPRA_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>

        <FormField
          label="Estado de compra"
          htmlFor="estado_compra"
          error={errors.estado_compra}
          required
        >
          <Select
            value={data.estado_compra}
            onValueChange={(value) =>
              setData('estado_compra', value as CompraFormData['estado_compra'])
            }
          >
            <SelectTrigger id="estado_compra" className="h-9 w-full">
              <SelectValue placeholder="Seleccione..." />
            </SelectTrigger>
            <SelectContent>
              {ESTADO_COMPRA_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>

        <FormField label="Forma de pago" htmlFor="forma_pago" error={errors.forma_pago}>
          <Input
            id="forma_pago"
            className="h-9"
            value={data.forma_pago}
            onChange={(e) => setData('forma_pago', e.target.value)}
            placeholder="Ej: Transferencia, contado, crédito 30 días"
          />
        </FormField>

        <FormField
          label="Fecha entrega estimada"
          htmlFor="fecha_entrega_estimada"
          error={errors.fecha_entrega_estimada}
        >
          <Input
            id="fecha_entrega_estimada"
            className="h-9"
            type="date"
            value={data.fecha_entrega_estimada}
            onChange={(e) => setData('fecha_entrega_estimada', e.target.value)}
          />
        </FormField>

        <FormField
          label="Fecha entrega real"
          htmlFor="fecha_entrega_real"
          error={errors.fecha_entrega_real}
        >
          <Input
            id="fecha_entrega_real"
            className="h-9"
            type="date"
            value={data.fecha_entrega_real}
            onChange={(e) => setData('fecha_entrega_real', e.target.value)}
          />
        </FormField>

        <FormField label="Días de crédito" htmlFor="dias_credito" error={errors.dias_credito}>
          <Input
            id="dias_credito"
            className="h-9"
            type="number"
            min={0}
            value={data.dias_credito}
            onChange={(e) => setData('dias_credito', e.target.value)}
          />
        </FormField>

        <FormField
          label="Condiciones de garantía"
          htmlFor="condiciones_garantia"
          error={errors.condiciones_garantia}
          className="md:col-span-3"
        >
          <Textarea
            id="condiciones_garantia"
            value={data.condiciones_garantia}
            onChange={(e) => setData('condiciones_garantia', e.target.value)}
            rows={3}
          />
        </FormField>

        <FormField
          label="Observaciones"
          htmlFor="observaciones"
          error={errors.observaciones}
          className="md:col-span-3"
        >
          <Textarea
            id="observaciones"
            value={data.observaciones}
            onChange={(e) => setData('observaciones', e.target.value)}
            rows={3}
          />
        </FormField>
      </CardContent>
    </Card>
  );
}