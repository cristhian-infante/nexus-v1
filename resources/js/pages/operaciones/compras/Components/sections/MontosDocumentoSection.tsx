// pages/operaciones/compras/Components/sections/MontosDocumentoSection.tsx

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
import { Plus, ExternalLink, Trash2 } from "lucide-react";

interface Props {
    data: CompraFormData;
    errors: Partial<Record<keyof CompraFormData, string>>;
    setData: <K extends keyof CompraFormData>(key: K, value: CompraFormData[K]) => void;
    tiposCambio: Option[];
    onOpenTipoCambioModal: () => void;
}

/**
 * Montos de la compra + URLs de documentos de respaldo.
 * Los documentos viven en data.documentos (string[]) y se envían con el submit.
 */
export function MontosDocumentoSection({
    data,
    errors,
    setData,
    tiposCambio,
    onOpenTipoCambioModal,
}: Props) {
    const requiresTipoCambio = data.moneda && data.moneda !== 'PEN';
    const documentos = data.documentos ?? [];
    const erroresDocs = errors as Record<string, string | undefined>;

    const calcularTotal = () => {
        const subtotal = parseFloat(data.subtotal) || 0;
        const igv = parseFloat(data.igv) || 0;
        return (subtotal + igv).toFixed(2);
    };

    const totalCalculado = calcularTotal();

    // ============ Documentos ============
    const agregarDocumento = () => setData('documentos', [...documentos, '']);

    const actualizarDocumento = (index: number, valor: string) =>
        setData('documentos', documentos.map((u, i) => (i === index ? valor : u)));

    const quitarDocumento = (index: number) =>
        setData('documentos', documentos.filter((_, i) => i !== index));

    return (
        <Card className="shadow-sm">
            <CardHeader className="pb-4 border-b">
                <CardTitle className="text-base font-semibold text-gray-800">
                    Montos y documentación
                </CardTitle>
            </CardHeader>

            <CardContent className="pt-5 space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
                    <FormField label="Moneda" htmlFor="moneda" error={errors.moneda}>
                        <Select
                            value={data.moneda}
                            onValueChange={(value) => {
                                setData('moneda', value as CompraFormData['moneda']);
                                if (value === 'PEN') setData('tipo_cambio_id', '');
                            }}
                        >
                            <SelectTrigger id="moneda" className="h-9 w-full">
                                <SelectValue placeholder="Seleccione..." />
                            </SelectTrigger>
                            <SelectContent>
                                {MONEDA_OPTIONS.map((opt) => (
                                    <SelectItem key={opt.value} value={opt.value}>
                                        {opt.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </FormField>

                    <FormField
                        label="Tipo de cambio"
                        htmlFor="tipo_cambio_id"
                        error={errors.tipo_cambio_id}
                        className="col-span-2 sm:col-span-1"
                    >
                        <div className="flex gap-2">
                            <Select
                                value={data.tipo_cambio_id}
                                onValueChange={(value) => setData('tipo_cambio_id', value)}
                                disabled={!requiresTipoCambio}
                            >
                                <SelectTrigger id="tipo_cambio_id" className="h-9 flex-1">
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

                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                className="h-9 w-9 shrink-0"
                                onClick={onOpenTipoCambioModal}
                                disabled={!requiresTipoCambio}
                                title="Agregar nuevo tipo de cambio"
                            >
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>
                    </FormField>

                    <FormField label="Subtotal" htmlFor="subtotal" error={errors.subtotal}>
                        <Input
                            id="subtotal"
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            className="h-9"
                            value={data.subtotal}
                            onChange={(e) => setData('subtotal', e.target.value)}
                        />
                    </FormField>

                    <FormField label="IGV" htmlFor="igv" error={errors.igv}>
                        <Input
                            id="igv"
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            className="h-9"
                            value={data.igv}
                            onChange={(e) => setData('igv', e.target.value)}
                        />
                    </FormField>

                    <FormField label="Total" htmlFor="total">
                        <Input
                            id="total"
                            type="number"
                            step="0.01"
                            value={totalCalculado}
                            readOnly
                            className="h-9 bg-gray-50 text-gray-900 font-semibold border-gray-200 cursor-not-allowed"
                        />
                    </FormField>
                </div>

                {/* ============ Documentos (varias URLs) ============ */}
                <div className="border-t pt-5 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="text-sm font-medium">Documentos</p>
                            <p className="text-xs text-muted-foreground">
                                Ingresa las URLs donde están almacenados los documentos de la compra.
                            </p>
                        </div>
                        <Button type="button" variant="outline" size="sm" onClick={agregarDocumento}>
                            <Plus className="mr-1 size-4" />
                            Agregar URL
                        </Button>
                    </div>

                    {erroresDocs.documentos && (
                        <p className="text-xs text-destructive">{erroresDocs.documentos}</p>
                    )}

                    {documentos.length === 0 ? (
                        <p className="rounded-md border border-dashed py-4 text-center text-xs text-muted-foreground">
                            Sin documentos. Usa "Agregar URL" para añadir uno.
                        </p>
                    ) : (
                        <div className="space-y-2">
                            {documentos.map((url, i) => {
                                const error = erroresDocs[`documentos.${i}`];
                                return (
                                    <div key={i}>
                                        <div className="flex gap-2">
                                            <Input
                                                type="url"
                                                placeholder="https://ejemplo.com/documento.pdf"
                                                className="h-9"
                                                value={url}
                                                onChange={(e) => actualizarDocumento(i, e.target.value)}
                                                aria-invalid={!!error}
                                            />
                                            {url.trim() !== "" && (
                                                <a
                                                    href={url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md border px-3 text-sm text-primary hover:bg-muted/50"
                                                >
                                                    <ExternalLink className="size-3.5" />
                                                    Ver
                                                </a>
                                            )}
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="h-9 w-9 shrink-0 text-muted-foreground hover:text-destructive"
                                                onClick={() => quitarDocumento(i)}
                                                title="Quitar URL"
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        </div>
                                        {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}