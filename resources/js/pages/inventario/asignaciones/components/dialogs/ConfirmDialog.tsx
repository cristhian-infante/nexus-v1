// components/inventario/asignaciones/ConfirmDialog.tsx

import { AlertTriangle, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AsignacionActivaInfo, Equipo, PersonaData } from "../../types";

interface ConfirmDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    persona: PersonaData | null;
    equipo: Equipo;
    asignacionActiva: AsignacionActivaInfo | null;
    loading: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

export function ConfirmDialog({
    open,
    onOpenChange,
    persona,
    equipo,
    asignacionActiva,
    loading,
    onConfirm,
    onCancel,
}: ConfirmDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                            <AlertTriangle className="h-5 w-5" />
                        </div>
                        <DialogTitle>Confirmar asignación</DialogTitle>
                    </div>
                    <DialogDescription>
                        {persona?.nombres} {persona?.apellidos} ya tiene asignado un equipo del mismo tipo
                        {asignacionActiva?.tipo_activo ? ` (${asignacionActiva.tipo_activo})` : ''}.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    <div className="rounded-lg border bg-muted/30 p-4">
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Equipo actual:</span>
                                <span className="font-medium font-mono">
                                    {asignacionActiva?.equipo_etiqueta || "Desconocido"}
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Fecha asignación:</span>
                                <span className="font-medium">
                                    {asignacionActiva?.fecha_asignacion || "Desconocida"}
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-sm border-t pt-2 mt-2">
                                <span className="text-muted-foreground">Nuevo equipo:</span>
                                <span className="font-medium font-mono text-primary">
                                    {equipo.etiqueta}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg bg-blue-50 dark:bg-blue-950/20 p-3 border border-blue-200 dark:border-blue-800">
                        <p className="text-xs text-blue-700 dark:text-blue-400">
                            Al asignar este nuevo equipo, la persona tendrá ambos equipos asignados.
                            La asignación anterior no se cerrará.
                        </p>
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={onCancel} disabled={loading}>
                        Cancelar
                    </Button>
                    <Button onClick={onConfirm} disabled={loading}>
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Asignando...
                            </>
                        ) : (
                            "Aceptar"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}