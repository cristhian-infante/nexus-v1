import { useState, useRef } from "react";
import { ArrowLeftToLine, Loader2, Laptop } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Equipo, EvidenciaArchivo } from "../../types";
import { EvidenciasSection } from "../form/EvidenciasSection";
import { NotaModal } from "../form/NotaModal";
import inventario from "@/routes/inventario";
import { router } from "@inertiajs/react"; 
import { AVERIA_VACIA, DatosAveria, MOTIVOS_DEVOLUCION, agregarAveria, faltaEnAveria, type DatosAveriaValor } from "../form/DatosAveria";

interface DevolverEquipoDialogProps {
    equipo: Equipo;
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    asignacionId: number;
}

export default function DevolverEquipoDialog({
    equipo,
    isOpen,
    onClose,
    onSuccess,
    asignacionId,
}: DevolverEquipoDialogProps) {
    const [loading, setLoading] = useState(false);
    const [motivo, setMotivo] = useState<string>("");
    const [averia, setAveria] = useState<DatosAveriaValor>(AVERIA_VACIA);
    const [observaciones, setObservaciones] = useState("");
    const [evidencias, setEvidencias] = useState<EvidenciaArchivo[]>([]);

    // Nota modal
    const [notaModalOpen, setNotaModalOpen] = useState(false);
    const [notaEditandoId, setNotaEditandoId] = useState<string | null>(null);
    const [notaTemporal, setNotaTemporal] = useState("");

    const isSubmittingRef = useRef(false);

    const resetForm = () => {
        evidencias.forEach((e) => URL.revokeObjectURL(e.preview));
        setEvidencias([]);
        setMotivo("");
        setAveria(AVERIA_VACIA);
        setObservaciones("");
        isSubmittingRef.current = false;
    };

    const handleOpenChange = (newOpen: boolean) => {
        if (!newOpen) {
            resetForm();
            onClose();
        }
    };

    const handleSubmit = () => {
        if (isSubmittingRef.current) return;
        isSubmittingRef.current = true;

        if (!motivo) {
            toast.error("Selecciona un motivo de devolución");
            isSubmittingRef.current = false;
            return;
        }

        const faltaAveria = faltaEnAveria(motivo, averia);
        if (faltaAveria) {
            toast.error(faltaAveria);
            isSubmittingRef.current = false;
            return;
        }

        const formData = new FormData();
        formData.append("motivo_devolucion", motivo);
        agregarAveria(formData, motivo, averia);
        formData.append("notas", observaciones);
        formData.append("fecha_devolucion", format(new Date(), "yyyy-MM-dd HH:mm:ss"));

        evidencias.forEach((e, i) => {
            formData.append(`evidencias[${i}]`, e.file);
            formData.append(`evidencias_categorias[${i}]`, e.categoria || "OTRO");
            formData.append(`evidencias_notas[${i}]`, e.nota || "");
        });

        router.post(
        inventario.asignaciones.devolver.store.url(asignacionId),
        formData,
        {
            preserveScroll: true,
            forceFormData: true,
            onStart: () => setLoading(true),
            onFinish: () => {
                setLoading(false);
                isSubmittingRef.current = false;
            },
            onSuccess: () => {
                //toast.success("Equipo devuelto correctamente");
                resetForm();
                onSuccess();
                onClose();
            },
        }
    );
    };

    const handleEditNota = (id: string, nota: string) => {
        setNotaEditandoId(id);
        setNotaTemporal(nota);
        setNotaModalOpen(true);
    };

    const handleGuardarNota = () => {
        if (notaEditandoId) {
            setEvidencias((prev) =>
                prev.map((e) =>
                    e.id === notaEditandoId ? { ...e, nota: notaTemporal } : e
                )
            );
            toast.success("Nota guardada");
        }
        setNotaModalOpen(false);
        setNotaEditandoId(null);
        setNotaTemporal("");
    };

    const handleCancelarNota = () => {
        setNotaModalOpen(false);
        setNotaEditandoId(null);
        setNotaTemporal("");
    };

    const persona = equipo.asignacion_actual?.persona;

    return (
        <>
            <Dialog open={isOpen} onOpenChange={handleOpenChange}>
                <DialogContent className="max-w-[90vw] lg:max-w-[1000px] max-h-[95vh] flex flex-col p-0 gap-0">
                    <DialogHeader className="px-6 pt-6 pb-4 border-b flex-shrink-0">
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                                    <Laptop className="h-5 w-5" />
                                </div>
                                <div className="min-w-0">
                                    <DialogTitle className="text-lg font-semibold leading-tight">
                                        Devolver {equipo.etiqueta}
                                    </DialogTitle>
                                    <DialogDescription className="text-sm truncate mt-0.5">
                                        {equipo.modelo?.nombre}
                                    </DialogDescription>
                                </div>
                            </div>
                            <Badge
                                variant="outline"
                                className="shrink-0 font-normal px-3 py-1"
                            >
                                {equipo.estado}
                            </Badge>
                        </div>
                    </DialogHeader>

                    <div className="flex-1 overflow-y-auto p-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Columna Izquierda */}
                            <div className="space-y-6">
                                <Card className="p-4 space-y-4">
                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-medium text-muted-foreground">
                                            Usuario
                                        </label>
                                        <p className="text-sm font-medium">
                                            {persona
                                                ? `${persona.nombres} ${persona.apellidos}`
                                                : "—"}
                                        </p>
                                        {persona?.correo && (
                                            <p className="text-xs text-muted-foreground">
                                                {persona.correo}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-medium text-muted-foreground">
                                            Fecha de asignación
                                        </label>
                                        <p className="text-sm">
                                            {equipo.asignacion_actual?.fecha_asignacion
                                                ? format(
                                                      new Date(
                                                          equipo.asignacion_actual
                                                              .fecha_asignacion
                                                      ),
                                                      "dd/MM/yyyy"
                                                  )
                                                : "—"}
                                        </p>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-muted-foreground">
                                            Motivo de devolución *
                                        </label>
                                        <Select value={motivo} onValueChange={setMotivo}>
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Seleccione un motivo" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {MOTIVOS_DEVOLUCION.map((m) => (
                                                    <SelectItem key={m.value} value={m.value}>
                                                        {m.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    {motivo === "AVERIA" && <DatosAveria valor={averia} onChange={setAveria} disabled={loading} />}

                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-muted-foreground">
                                            Observaciones
                                        </label>
                                        <textarea
                                            className="border rounded p-2 w-full min-h-[80px] text-sm"
                                            placeholder="Ingrese observaciones sobre el estado del equipo..."
                                            value={observaciones}
                                            onChange={(e) => setObservaciones(e.target.value)}
                                        />
                                    </div>
                                </Card>
                            </div>

                            {/* Columna Derecha */}
                            <div>
                                <EvidenciasSection
                                    evidencias={evidencias}
                                    onEvidenciasChange={setEvidencias}
                                    onEditNota={handleEditNota}
                                />
                            </div>
                        </div>
                    </div>

                    <DialogFooter className="px-6 py-4 border-t bg-muted/30 flex-shrink-0 flex-row justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-3">
                            {motivo ? (
                                <span className="flex items-center gap-2 text-sm text-emerald-600">
                                    <span className="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
                                    Listo para devolver
                                </span>
                            ) : (
                                <span className="flex items-center gap-2 text-sm text-amber-600">
                                    <span className="inline-block h-2 w-2 rounded-full bg-amber-500"></span>
                                    Selecciona un motivo
                                </span>
                            )}
                            {evidencias.length > 0 && (
                                <span className="text-xs text-muted-foreground">
                                    · {evidencias.length} foto
                                    {evidencias.length !== 1 ? "s" : ""}
                                </span>
                            )}
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant="ghost"
                                onClick={() => handleOpenChange(false)}
                                disabled={loading}
                            >
                                Cancelar
                            </Button>
                            <Button
                                onClick={handleSubmit}
                                disabled={loading || !motivo}
                                size="default"
                                className="min-w-[150px]"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Devolviendo...
                                    </>
                                ) : (
                                    <>
                                        Devolver equipo
                                        <ArrowLeftToLine className="ml-2 h-4 w-4" />
                                    </>
                                )}
                            </Button>
                        </div>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <NotaModal
                open={notaModalOpen}
                nota={notaTemporal}
                onNotaChange={setNotaTemporal}
                onGuardar={handleGuardarNota}
                onCancelar={handleCancelarNota}
            />
        </>
    );
}