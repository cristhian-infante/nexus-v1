// components/inventario/asignaciones/AsignarEquipoDialog.tsx

import { useState, useRef } from "react";
import { ArrowRight, Loader2, Laptop } from "lucide-react";
import { format } from "date-fns";
import { router } from "@inertiajs/react";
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
import { ConfirmDialog } from "./ConfirmDialog";
import { AsignacionActivaInfo, Equipo, EvidenciaArchivo, PersonaData } from "../../types";
import { BuscadorPersona } from "../form/BuscadorPersona";
import { DatosAsignacion } from "../form/DatosAsignacion";
import { Observaciones } from "../form/Observaciones";
import { ChecklistConfiguracion, agregarChecklist, checklistInicial } from "../form/ChecklistConfiguracion";
import { EvidenciasSection } from "../form/EvidenciasSection";
import { NotaModal } from "../form/NotaModal";
import { PrecioReposicion } from "../form/PrecioReposicion";

interface AsignarEquipoDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    equipo: Equipo;
    onSuccess?: () => void;
    onCancel?: () => void;
}

export default function AsignarEquipoDialog({
    open,
    onOpenChange,
    equipo,
    onSuccess,
    onCancel,
}: AsignarEquipoDialogProps) {
    const [loading, setLoading] = useState(false);
    const [persona, setPersona] = useState<PersonaData | null>(null);
    const [asignacionActiva, setAsignacionActiva] = useState<AsignacionActivaInfo | null>(null);
    const [fechaAsignacion, setFechaAsignacion] = useState<Date>(new Date());
    const [fechaDevolucionEstimada, setFechaDevolucionEstimada] = useState<Date | undefined>(undefined);
    const [tipoAsignacion, setTipoAsignacion] = useState<string>("ASIGNACION_DIRECTA");
    const [tipoActivo, setTipoActivo] = useState<any>(equipo.tipo_activo);

    const [nombrePc, setNombrePc] = useState("");
    const [nombreUsuarioPc, setNombreUsuarioPc] = useState("");

    // Precio de reposición
    const [precioReposicion, setPrecioReposicion] = useState<string>("");
    const [monedaReposicion, setMonedaReposicion] = useState<string>("PEN");

    const [observaciones, setObservaciones] = useState("");
    const [checklist, setChecklist] = useState(() => checklistInicial(equipo));
    const [evidencias, setEvidencias] = useState<EvidenciaArchivo[]>([]);

    // Modal de nota
    const [notaModalOpen, setNotaModalOpen] = useState(false);
    const [notaEditandoId, setNotaEditandoId] = useState<string | null>(null);
    const [notaTemporal, setNotaTemporal] = useState("");

    // Confirm dialog
    const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
    const [datosAsignacion, setDatosAsignacion] = useState<any>(null);

    const isSubmittingRef = useRef(false);

    const resetForm = () => {
        evidencias.forEach((e) => URL.revokeObjectURL(e.preview));
        setEvidencias([]);
        setPersona(null);
        setAsignacionActiva(null);
        setFechaAsignacion(new Date());
        setFechaDevolucionEstimada(undefined);
        setTipoAsignacion("ASIGNACION_DIRECTA");
        setObservaciones("");
        setChecklist(checklistInicial(equipo));
        setNombrePc("");
        setNombreUsuarioPc("");
        setPrecioReposicion("");
        setMonedaReposicion("PEN");
        setConfirmDialogOpen(false);
        isSubmittingRef.current = false;
    };

    const handleOpenChange = (newOpen: boolean) => {
        if (!newOpen) {
            resetForm();
        }
        onOpenChange(newOpen);
    };

    /**
     * Construye el FormData con todos los datos (incluyendo archivos).
     */
    const buildFormData = (data: any, confirmarDoble: boolean): FormData => {
        const formData = new FormData();

        formData.append("equipo_id", data.equipo_id.toString());
        formData.append("persona_id", data.persona_id.toString());
        formData.append("fecha_asignacion", data.fecha_asignacion);

        if (data.fecha_devolucion_estimada) {
            formData.append("fecha_devolucion_estimada", data.fecha_devolucion_estimada);
        }
        if (data.tipo_asignacion) {
            formData.append("tipo_asignacion", data.tipo_asignacion);
        }
        if (data.nombre_pc) {
            formData.append("nombre_pc", data.nombre_pc);
        }
        if (data.nombre_usuario_pc) {
            formData.append("nombre_usuario_pc", data.nombre_usuario_pc);
        }
        if (data.observaciones) {
            formData.append("observaciones", data.observaciones);
        }

        // Precio de reposición
        if (data.precio_reposicion) {
            formData.append("precio_reposicion", data.precio_reposicion);
        }
        if (data.moneda_reposicion) {
            formData.append("moneda_reposicion", data.moneda_reposicion);
        }

        formData.append("confirmar_doble_asignacion", confirmarDoble ? "1" : "0");
        agregarChecklist(formData, checklist);

        // Evidencias (archivos)
        data.evidencias.forEach((file: File, index: number) => {
            formData.append(`evidencias[${index}]`, file);
            formData.append(
                `evidencias_categorias[${index}]`,
                data.evidencias_categorias[index] || "OTRO"
            );
            formData.append(
                `evidencias_notas[${index}]`,
                data.evidencias_notas[index] || ""
            );
        });

        return formData;
    };

    /**
     * Envía la asignación con Inertia (router.post).
     */
    const ejecutarAsignacion = (data: any, confirmarDoble: boolean) => {
        const formData = buildFormData(data, confirmarDoble);

        router.post(
            "/inventario/asignaciones/asignar-equipo",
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
                    resetForm();
                    onOpenChange(false);
                    onSuccess?.();
                },
                onError: (errors) => {
                    // Los demás errores (p. ej. equipo no asignable) salen en un toast (useFlashToast).
                    // La doble asignación no: abre su propio diálogo de confirmación.
                    if ((errors as any).tiene_asignacion_activa) {
                        setDatosAsignacion(data);
                        setConfirmDialogOpen(true);
                    }
                },
            }
        );
    };

    const handleSubmit = () => {
        if (isSubmittingRef.current) return;
        isSubmittingRef.current = true;

        if (!persona) {
            isSubmittingRef.current = false;
            return;
        }

        if (!persona.usuario || !persona.usuario.id) {
            isSubmittingRef.current = false;
            return;
        }

        const data = {
            equipo_id: equipo.id,
            persona_id: persona.id,
            fecha_asignacion: format(fechaAsignacion, "yyyy-MM-dd"),
            fecha_devolucion_estimada: fechaDevolucionEstimada
                ? format(fechaDevolucionEstimada, "yyyy-MM-dd")
                : null,
            tipo_asignacion: fechaDevolucionEstimada ? tipoAsignacion : "ASIGNACION_DIRECTA",
            nombre_pc: nombrePc || null,
            nombre_usuario_pc: nombreUsuarioPc || null,
            precio_reposicion: precioReposicion || null,
            moneda_reposicion: monedaReposicion,
            observaciones,
            evidencias: evidencias.map((e) => e.file),
            evidencias_categorias: evidencias.map((e) => e.categoria),
            evidencias_notas: evidencias.map((e) => e.nota),
        };

        // Si ya sabemos que hay asignación activa, mostrar el confirm
        if (asignacionActiva) {
            setDatosAsignacion(data);
            setConfirmDialogOpen(true);
            isSubmittingRef.current = false;
            return;
        }

        ejecutarAsignacion(data, false);
    };

    const handleConfirmarAsignacion = () => {
        if (isSubmittingRef.current) return;
        isSubmittingRef.current = true;

        if (datosAsignacion) {
            setConfirmDialogOpen(false);
            setTimeout(() => {
                ejecutarAsignacion(datosAsignacion, true);
            }, 150);
        } else {
            isSubmittingRef.current = false;
        }
    };

    const handleCancelarAsignacion = () => {
        setConfirmDialogOpen(false);
        setDatosAsignacion(null);
        isSubmittingRef.current = false;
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

    return (
        <>
            <Dialog open={open} onOpenChange={handleOpenChange}>
                <DialogContent className="max-w-[90vw] lg:max-w-[1000px] max-h-[95vh] flex flex-col p-0 gap-0">
                    <DialogHeader className="px-6 pt-6 pb-4 border-b flex-shrink-0">
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                                    <Laptop className="h-5 w-5" />
                                </div>
                                <div className="min-w-0">
                                    <DialogTitle className="text-lg font-semibold leading-tight">
                                        Asignar {equipo.etiqueta}
                                    </DialogTitle>
                                    <DialogDescription className="text-sm truncate mt-0.5">
                                        {equipo.modelo?.nombre}
                                    </DialogDescription>
                                </div>
                            </div>
                            <Badge variant="outline" className="shrink-0 font-normal px-3 py-1">
                                {equipo.estado}
                            </Badge>
                        </div>
                    </DialogHeader>

                    <div className="flex-1 overflow-y-auto p-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="space-y-6">
                                <BuscadorPersona
                                    equipoId={equipo.id}
                                    onPersonaEncontrada={setPersona}
                                    onAsignacionActiva={setAsignacionActiva}
                                />

                                <DatosAsignacion
                                    fechaAsignacion={fechaAsignacion}
                                    onFechaAsignacionChange={setFechaAsignacion}
                                    fechaDevolucionEstimada={fechaDevolucionEstimada}
                                    onFechaDevolucionEstimadaChange={setFechaDevolucionEstimada}
                                    tipoAsignacion={tipoAsignacion}
                                    onTipoAsignacionChange={setTipoAsignacion}
                                    tipoActivo={tipoActivo}
                                    onTipoActivoChange={setTipoActivo}
                                    nombrePc={nombrePc}
                                    onNombrePcChange={setNombrePc}
                                    nombreUsuarioPc={nombreUsuarioPc}
                                    onNombreUsuarioPcChange={setNombreUsuarioPc}
                                />

                                {/* Precio de reposición */}
                                <PrecioReposicion
                                    precio={precioReposicion}
                                    onPrecioChange={setPrecioReposicion}
                                    moneda={monedaReposicion}
                                    onMonedaChange={setMonedaReposicion}
                                />

                                <ChecklistConfiguracion
                                    valor={checklist}
                                    onChange={setChecklist}
                                    disabled={loading}
                                />

                                <Observaciones
                                    value={observaciones}
                                    onChange={setObservaciones}
                                />
                            </div>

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
                            {persona ? (
                                <span className="flex items-center gap-2 text-sm text-emerald-600">
                                    <span className="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
                                    Listo para asignar
                                </span>
                            ) : (
                                <span className="flex items-center gap-2 text-sm text-amber-600">
                                    <span className="inline-block h-2 w-2 rounded-full bg-amber-500"></span>
                                    Busca un usuario
                                </span>
                            )}
                            {evidencias.length > 0 && (
                                <span className="text-xs text-muted-foreground">
                                    · {evidencias.length} foto{evidencias.length !== 1 ? "s" : ""}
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
                                disabled={loading || !persona}
                                size="default"
                                className="min-w-[140px]"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Asignando...
                                    </>
                                ) : (
                                    <>
                                        Asignar equipo
                                        <ArrowRight className="ml-2 h-4 w-4" />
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

            <ConfirmDialog
                open={confirmDialogOpen}
                onOpenChange={setConfirmDialogOpen}
                persona={persona}
                equipo={equipo}
                asignacionActiva={asignacionActiva}
                loading={loading}
                onConfirm={handleConfirmarAsignacion}
                onCancel={handleCancelarAsignacion}
            />
        </>
    );
}