// components/inventario/asignaciones/Evidencias/NotaModal.tsx

import { Edit2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface NotaModalProps {
    open: boolean;
    nota: string;
    onNotaChange: (value: string) => void;
    onGuardar: () => void;
    onCancelar: () => void;
}

export function NotaModal({ open, nota, onNotaChange, onGuardar, onCancelar }: NotaModalProps) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="bg-background rounded-xl p-6 max-w-md w-full mx-4 shadow-2xl border">
                <div className="flex items-center gap-2 mb-4">
                    <Edit2 className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold">Editar nota de la imagen</h3>
                </div>
                <Textarea
                    value={nota}
                    onChange={(e) => onNotaChange(e.target.value)}
                    placeholder="Describe el detalle de esta imagen (ej: rayón en la esquina, tecla dañada, etc.)"
                    rows={4}
                    className="mb-4 resize-none"
                    autoFocus
                />
                <div className="flex justify-end gap-2">
                    <Button variant="ghost" onClick={onCancelar}>
                        Cancelar
                    </Button>
                    <Button onClick={onGuardar}>
                        Guardar nota
                    </Button>
                </div>
            </div>
        </div>
    );
}