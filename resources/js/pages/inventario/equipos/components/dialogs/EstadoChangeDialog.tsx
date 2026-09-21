import { useState } from "react";
import { router } from "@inertiajs/react";
import { toast } from "sonner";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, AlertTriangle } from "lucide-react";
import inventario from "@/routes/inventario";
import { Equipo } from "../../types";

// Estados que requieren motivo obligatorio
export const ESTADOS_CON_MOTIVO = [
    "RESERVADO",
    "INOPERATIVO",
    "INACTIVO",
    "BAJA",
] as const;

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    equipo: Equipo;
    nuevoEstado: string;
    onSuccess?: () => void;
}

export function EstadoChangeDialog({
    open,
    onOpenChange,
    equipo,
    nuevoEstado,
    onSuccess,
}: Props) {
    const [motivo, setMotivo] = useState("");
    const [saving, setSaving] = useState(false);

    const requiereMotivo = ESTADOS_CON_MOTIVO.includes(nuevoEstado as any);

    const handleGuardar = () => {
        if (requiereMotivo && motivo.trim().length === 0) {
            toast.error("El motivo es obligatorio para este estado.");
            return;
        }

        setSaving(true);

        router.patch(
            inventario.equipos.cambiarEstado(equipo.etiqueta),
            {
                estado: nuevoEstado,
                motivo: motivo.trim() || null,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setMotivo("");
                    onOpenChange(false);
                    onSuccess?.();
                },
                onError: (errors) => {
                    toast.error(errors.motivo ?? "Revisa los datos.");
                },
                onFinish: () => setSaving(false),
            }
        );
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        {requiereMotivo && (
                            <AlertTriangle className="size-4 text-amber-500" />
                        )}
                        Cambiar estado a {nuevoEstado}
                    </DialogTitle>
                    <DialogDescription>
                        Equipo <strong>{equipo.etiqueta}</strong> — Estado actual:{" "}
                        <strong>{equipo.estado}</strong>
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-3 py-2">
                    <div className="space-y-1.5">
                        <Label htmlFor="motivo" className="text-xs">
                            Motivo{" "}
                            {requiereMotivo ? (
                                <span className="text-destructive">*</span>
                            ) : (
                                <span className="text-muted-foreground">
                                    (opcional)
                                </span>
                            )}
                        </Label>
                        <Textarea
                            id="motivo"
                            rows={3}
                            placeholder={
                                requiereMotivo
                                    ? "Explica brevemente el motivo del cambio..."
                                    : "Nota opcional (ej: mantenimiento preventivo)"
                            }
                            value={motivo}
                            onChange={(e) => setMotivo(e.target.value)}
                            maxLength={500}
                        />
                        <p className="text-right text-[11px] text-muted-foreground">
                            {motivo.length}/500
                        </p>
                    </div>
                </div>

                <DialogFooter>
                    <Button
                        variant="ghost"
                        onClick={() => onOpenChange(false)}
                        disabled={saving}
                    >
                        Cancelar
                    </Button>
                    <Button onClick={handleGuardar} disabled={saving}>
                        {saving ? (
                            <>
                                <Loader2 className="mr-2 size-4 animate-spin" />
                                Guardando...
                            </>
                        ) : (
                            "Confirmar cambio"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}