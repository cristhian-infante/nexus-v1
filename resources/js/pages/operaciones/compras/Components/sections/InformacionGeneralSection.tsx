// pages/operaciones/compras/Components/sections/InformacionGeneralSection.tsx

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
import { TIPO_COMPRA_OPTIONS } from "../../constants/compra.constants";

interface Props {
    data: CompraFormData;
    errors: Partial<Record<keyof CompraFormData, string>>;
    setData: <K extends keyof CompraFormData>(key: K, value: CompraFormData[K]) => void;
}

/**
 * Reemplaza a DatosGeneralesSection + ProveedorSection + CondicionesComercialesSection.
 * Un solo Card, un solo header, una sola grilla: sin celdas vacías ni padding duplicado.
 */
export function InformacionGeneralSection({ data, errors, setData }: Props) {
    return (
        <Card className="shadow-sm">
            <CardHeader className="pb-4 border-b">
                <CardTitle className="text-base font-semibold text-gray-800">
                    Información de la compra
                </CardTitle>
            </CardHeader>

            <CardContent className="pt-5 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-4">
                    <FormField
                        label="Número de documento"
                        htmlFor="numero_documento"
                        error={errors.numero_documento}
                        required
                    >
                        <Input
                            id="numero_documento"
                            className="h-9"
                            value={data.numero_documento}
                            onChange={(e) => setData('numero_documento', e.target.value)}
                        />
                    </FormField>

                    <FormField label="Fecha de compra" htmlFor="fecha_compra" error={errors.fecha_compra} required>
                        <Input
                            id="fecha_compra"
                            type="date"
                            className="h-9"
                            value={data.fecha_compra}
                            onChange={(e) => setData('fecha_compra', e.target.value)}
                        />
                    </FormField>

                    <FormField label="Tipo de compra" htmlFor="tipo_compra" error={errors.tipo_compra} required>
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

                    <FormField label="Proveedor" htmlFor="proveedor" error={errors.proveedor} required>
                        <Input
                            id="proveedor"
                            className="h-9"
                            value={data.proveedor}
                            onChange={(e) => setData('proveedor', e.target.value)}
                        />
                    </FormField>

                    <FormField label="Contacto" htmlFor="proveedor_contacto" error={errors.proveedor_contacto}>
                        <Input
                            id="proveedor_contacto"
                            className="h-9"
                            value={data.proveedor_contacto}
                            onChange={(e) => setData('proveedor_contacto', e.target.value)}
                        />
                    </FormField>

                    <FormField label="Teléfono" htmlFor="proveedor_telefono" error={errors.proveedor_telefono}>
                        <Input
                            id="proveedor_telefono"
                            type="tel"
                            className="h-9"
                            value={data.proveedor_telefono}
                            onChange={(e) => setData('proveedor_telefono', e.target.value)}
                        />
                    </FormField>
                </div>

                <div className="border-t pt-5">
                    <FormField
                        label="Condiciones de garantía"
                        htmlFor="condiciones_garantia"
                        error={errors.condiciones_garantia}
                    >
                        <Textarea
                            id="condiciones_garantia"
                            value={data.condiciones_garantia}
                            onChange={(e) => setData('condiciones_garantia', e.target.value)}
                            rows={2}
                            className="resize-none"
                        />
                    </FormField>
                </div>
            </CardContent>
        </Card>
    );
}