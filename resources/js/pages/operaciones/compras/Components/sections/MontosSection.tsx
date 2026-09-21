// pages/operaciones/compras/Components/sections/MontosSection.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormField } from "@/components/shared/FormField";
import { CompraFormData, Option } from "../../types/compra";
import { MONEDA_OPTIONS } from "../../constants/compra.constants";
import { Plus } from "lucide-react";

interface Props {
  data: CompraFormData;
  errors: Partial<Record<keyof CompraFormData, string>>;
  setData: <K extends keyof CompraFormData>(key: K, value: CompraFormData[K]) => void;
  tiposCambio: Option[];
  onOpenTipoCambioModal: () => void;
}

export function MontosSection({
  data,
  errors,
  setData,
  tiposCambio,
  onOpenTipoCambioModal
}: Props) {

  const requiresTipoCambio = data.moneda && data.moneda !== 'PEN';

  const calcularTotal = () => {
    const subtotal = parseFloat(data.subtotal) || 0;
    const igv = parseFloat(data.igv) || 0;
    return (subtotal + igv).toFixed(2);
  };

  const totalCalculado = calcularTotal();

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4 border-b">
        <CardTitle className="text-lg font-semibold text-gray-800">Montos</CardTitle>
      </CardHeader>

      <CardContent className="pt-6 space-y-6">

        {/* FILA 1: Moneda y Tipo de Cambio */}
        {/* Usamos Flexbox para que ambos campos ocupen exactamente el mismo ancho */}
        <div className="flex flex-col md:flex-row gap-6">

          {/* MONEDA - Ocupa el 50% del ancho */}
          <div className="flex-1">
            <FormField label="Moneda" htmlFor="moneda" error={errors.moneda}>
              <Select
                value={data.moneda}
                onValueChange={(value) => {
                  setData('moneda', value as CompraFormData['moneda']);
                  if (value === 'PEN') setData('tipo_cambio_id', '');
                }}
              >
                <SelectTrigger id="moneda" className="h-10 w-full">
                  <SelectValue placeholder="Seleccione..." />
                </SelectTrigger>
                <SelectContent>
                  {MONEDA_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>
          </div>

          {/* TIPO DE CAMBIO - Ocupa el 50% del ancho */}
          <div className="flex-1">
            <FormField label="Tipo de cambio" htmlFor="tipo_cambio_id" error={errors.tipo_cambio_id}>
              <div className="flex gap-2 w-full">
                {/* El Select ocupa todo el espacio disponible menos el botón */}
                <Select
                  value={data.tipo_cambio_id}
                  onValueChange={(value) => setData('tipo_cambio_id', value)}
                  disabled={!requiresTipoCambio}
                >
                  <SelectTrigger id="tipo_cambio_id" className="h-10 flex-1">
                    <SelectValue placeholder={!requiresTipoCambio ? "No aplica" : "Seleccione..."} />
                  </SelectTrigger>
                  <SelectContent>
                    {tiposCambio.map((tc) => {
                      const compraMatch = tc.label.match(/C:\s*([\d.]+)/);
                      const ventaMatch = tc.label.match(/V:\s*([\d.]+)/);
                      const compra = compraMatch ? compraMatch[1] : '';
                      const venta = ventaMatch ? ventaMatch[1] : '';
                      return (
                        <SelectItem key={tc.id} value={String(tc.id)}>
                          {`C: ${compra} / V: ${venta}`}
                        </SelectItem>
                      );
                    })}
                    {tiposCambio.length === 0 && requiresTipoCambio && (
                      <div className="p-2 text-sm text-center text-muted-foreground">
                        No hay tipos de cambio
                      </div>
                    )}
                  </SelectContent>
                </Select>

                {/* Botón cuadrado, ancho fijo */}
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 shrink-0"
                  onClick={onOpenTipoCambioModal}
                  disabled={!requiresTipoCambio}
                  title="Agregar nuevo tipo de cambio"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </FormField>
          </div>
        </div>

        {/* FILA 2: Subtotal, IGV y Total */}
        {/* Usamos Flexbox para que los tres campos tengan el mismo ancho */}
        <div className="flex flex-col md:flex-row gap-6">

          {/* SUBTOTAL */}
          <div className="flex-1">
            <FormField label="Subtotal" htmlFor="subtotal" error={errors.subtotal}>
              <Input
                id="subtotal"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={data.subtotal}
                onChange={(e) => setData('subtotal', e.target.value)}
                className="h-10"
              />
            </FormField>
          </div>

          {/* IGV */}
          <div className="flex-1">
            <FormField label="IGV" htmlFor="igv" error={errors.igv}>
              <Input
                id="igv"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={data.igv}
                onChange={(e) => setData('igv', e.target.value)}
                className="h-10"
              />
            </FormField>
          </div>

          {/* TOTAL */}
          <div className="flex-1">
            <FormField label="Total" htmlFor="total" error={errors.total}>
              <Input
                id="total"
                type="number"
                step="0.01"
                value={totalCalculado}
                readOnly
                className="h-10 bg-gray-50 text-gray-900 font-semibold border-gray-200 cursor-not-allowed"
              />
            </FormField>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}