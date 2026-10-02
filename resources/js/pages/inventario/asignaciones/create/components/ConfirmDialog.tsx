import { AlertTriangle, Loader2, Laptop } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

// ============================================================
//  TIPOS
// ============================================================

export interface AsignacionActivaInfo {
    id?: number;
    equipo_etiqueta: string;
    equipo_nombre?: string;
    tipo_activo?: string | null;
    fabricante?: string | null;
    modelo?: string | null;
    fecha_asignacion: string;
}

interface ConfirmDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    personaNombre: string;
    personaDocumento?: string;
    equipoNuevo: string;
    equipoNuevoModelo?: string;
    asignacionActiva: AsignacionActivaInfo | null;
    loading: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

// ============================================================
//  COMPONENTE
// ============================================================

export function ConfirmDialog({
    open,
    onOpenChange,
    personaNombre,
    personaDocumento,
    equipoNuevo,
    equipoNuevoModelo,
    asignacionActiva,
    loading,
    onConfirm,
    onCancel,
}: ConfirmDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className="max-w-md"
                onInteractOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                            <AlertTriangle className="h-5 w-5" />
                        </div>
                        <DialogTitle>Doble asignación detectada</DialogTitle>
                    </div>
                    <DialogDescription>
                        <span className="font-medium text-foreground">{personaNombre}</span>
                        {personaDocumento && (
                            <span className="text-muted-foreground"> ({personaDocumento})</span>
                        )}{' '}
                        ya tiene asignado un equipo del mismo tipo.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    {/* ============================================== */}
                    {/*  ASIGNACIÓN ACTUAL                              */}
                    {/* ============================================== */}
                    <div className="rounded-lg border bg-amber-50/50 dark:bg-amber-950/10 border-amber-200 dark:border-amber-800 p-4 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-wide">
                            <Laptop className="h-3.5 w-3.5" />
                            Equipo actual asignado
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Etiqueta:</span>
                                <span className="font-mono font-semibold">
                                    {asignacionActiva?.equipo_etiqueta || 'Desconocido'}
                                </span>
                            </div>

                            {asignacionActiva?.equipo_nombre && (
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Equipo:</span>
                                    <span className="font-medium truncate ml-2 text-right">
                                        {asignacionActiva.equipo_nombre}
                                    </span>
                                </div>
                            )}

                            {asignacionActiva?.tipo_activo && (
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Tipo:</span>
                                    <span className="font-medium">{asignacionActiva.tipo_activo}</span>
                                </div>
                            )}

                            <div className="flex items-center justify-between text-sm border-t pt-2 mt-2">
                                <span className="text-muted-foreground">Asignado el:</span>
                                <span className="font-medium">
                                    {asignacionActiva?.fecha_asignacion || 'Desconocida'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* ============================================== */}
                    {/*  NUEVO EQUIPO                                  */}
                    {/* ============================================== */}
                    <div className="rounded-lg border bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-800 p-4 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">
                            <Laptop className="h-3.5 w-3.5" />
                            Nuevo equipo a asignar
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Etiqueta:</span>
                                <span className="font-mono font-semibold text-primary">
                                    {equipoNuevo}
                                </span>
                            </div>
                            {equipoNuevoModelo && (
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Modelo:</span>
                                    <span className="font-medium truncate ml-2 text-right">
                                        {equipoNuevoModelo}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* ============================================== */}
                    {/*  ADVERTENCIA                                   */}
                    {/* ============================================== */}
                    <div className="rounded-lg bg-blue-50 dark:bg-blue-950/20 p-3 border border-blue-200 dark:border-blue-800">
                        <p className="text-xs text-blue-700 dark:text-blue-400">
                            Al aceptar, la persona tendrá <strong>ambos equipos</strong> asignados
                            simultáneamente. La asignación anterior <strong>no se cerrará</strong>{' '}
                            automáticamente.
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
                            'Aceptar y asignar'
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}