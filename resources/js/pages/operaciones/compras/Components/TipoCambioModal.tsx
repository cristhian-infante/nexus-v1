// pages/operaciones/compras/Components/TipoCambioModal.tsx

import { useState, useEffect, FormEvent } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/FormField";
import { Option } from "../types/compra";
import operaciones from "@/routes/operaciones";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onCreated: (nuevoTipoCambio: Option) => void;
}

interface ApiResponse {
    success: boolean;
    data: {
        id: number;
        label: string;
    };
    message?: string;
    errors?: Record<string, string[]>;
}

export function TipoCambioModal({ isOpen, onClose, onCreated }: Props) {
    const [fecha, setFecha] = useState(new Date().toISOString().split("T")[0]);
    const [compra, setCompra] = useState("");
    const [venta, setVenta] = useState("");
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string[]>>({});

    // Resetear el formulario cada vez que se abre
    useEffect(() => {
        if (isOpen) {
            setErrors({});
            setFecha(new Date().toISOString().split("T")[0]);
            setCompra("");
            setVenta("");
        }
    }, [isOpen]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        try {
            const response = await fetch(operaciones.tipoCambio.quickStore.url(), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "X-CSRF-TOKEN":
                        document
                            .querySelector('meta[name="csrf-token"]')
                            ?.getAttribute("content") || "",
                },
                body: JSON.stringify({
                    fecha,
                    compra: parseFloat(compra),
                    venta: parseFloat(venta),
                }),
            });

            const data: ApiResponse = await response.json();

            // Errores de validación (422)
            if (response.status === 422) {
                setErrors(data.errors || {});
                return;
            }

            // Otros errores
            if (!response.ok) {
                throw new Error(data.message || "Error al guardar el tipo de cambio");
            }

            // Éxito: notificar al padre
            onCreated({
                id: data.data.id,
                label: data.data.label,
            });
            onClose();
        } catch (error: any) {
            setErrors({ general: [error.message] });
        } finally {
            setProcessing(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Nuevo Tipo de Cambio</DialogTitle>
                    <DialogDescription>
                        Registra el tipo de cambio del día. Se guardará y podrás usarlo en esta compra.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <FormField label="Fecha" htmlFor="tc_fecha" error={errors.fecha?.[0]}>
                        <Input
                            id="tc_fecha"
                            type="date"
                            value={fecha}
                            onChange={(e) => setFecha(e.target.value)}
                            className="h-10"
                        />
                    </FormField>

                    <div className="grid grid-cols-2 gap-3">
                        <FormField label="Compra" htmlFor="tc_compra" error={errors.compra?.[0]}>
                            <Input
                                id="tc_compra"
                                type="number"
                                step="0.0001"
                                placeholder="3.2540"
                                value={compra}
                                onChange={(e) => setCompra(e.target.value)}
                                className="h-10"
                            />
                        </FormField>

                        <FormField label="Venta" htmlFor="tc_venta" error={errors.venta?.[0]}>
                            <Input
                                id="tc_venta"
                                type="number"
                                step="0.0001"
                                placeholder="3.1060"
                                value={venta}
                                onChange={(e) => setVenta(e.target.value)}
                                className="h-10"
                            />
                        </FormField>
                    </div>

                    {errors.general && (
                        <p className="text-sm text-red-600">{errors.general[0]}</p>
                    )}

                    <div className="flex justify-end gap-2 pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            disabled={processing}
                        >
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={processing || !compra || !venta}>
                            {processing ? "Guardando..." : "Guardar"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}