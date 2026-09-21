// components/inventario/asignaciones/form/PrecioReposicion.tsx

import { AlertTriangle } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface PrecioReposicionProps {
    precio: string;
    onPrecioChange: (value: string) => void;
    moneda: string;
    onMonedaChange: (value: string) => void;
    error?: string;
}

export function PrecioReposicion({
    precio,
    onPrecioChange,
    moneda,
    onMonedaChange,
    error,
}: PrecioReposicionProps) {
    return (
        <div className="space-y-2">
            <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                <Label className="text-sm font-medium">
                    Valor de penalidad
                </Label>
            </div>

            <p className="text-xs text-muted-foreground">
                Precio a cobrar si el equipo se pierde o daña.
            </p>

            <div className="grid grid-cols-[1fr_120px] gap-2">
                <Input
                    type="number"
                    step="0.01"
                    min="0"
                    max="999999.99"
                    value={precio}
                    onChange={(e) => onPrecioChange(e.target.value)}
                    placeholder="0.00"
                    className={error ? "border-red-500" : ""}
                />

                <Select value={moneda} onValueChange={onMonedaChange}>
                    <SelectTrigger>
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="PEN">S/ Soles</SelectItem>
                        <SelectItem value="USD">$ Dólares</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {error && <p className="text-xs text-red-500">{error}</p>}
        </div>
    );
}