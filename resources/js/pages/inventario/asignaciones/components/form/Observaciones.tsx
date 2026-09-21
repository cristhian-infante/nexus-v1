// components/inventario/asignaciones/Observaciones.tsx

import { Info } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ObservacionesProps {
    value: string;
    onChange: (value: string) => void;
}

export function Observaciones({ value, onChange }: ObservacionesProps) {
    return (
        <div className="space-y-2">
            <Label htmlFor="observaciones" className="text-sm font-medium text-foreground flex items-center gap-2">
                <Info className="h-4 w-4" />
                Observaciones
                <span className="text-muted-foreground font-normal text-sm">(opcional)</span>
            </Label>
            <Textarea
                id="observaciones"
                placeholder="Estado del equipo, accesorios entregados, condiciones..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                rows={3}
                className="resize-none"
            />
        </div>
    );
}