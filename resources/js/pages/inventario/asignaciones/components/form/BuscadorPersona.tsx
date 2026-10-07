// components/inventario/asignaciones/BuscadorPersona.tsx

import { useState, useEffect } from "react";
import { Search, Loader2, X, Building2, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import seguridad from "@/routes/seguridad";
import { AsignacionActivaInfo, PersonaData } from "../../types";

interface BuscadorPersonaProps {
    onPersonaEncontrada: (persona: PersonaData| null) => void;
    onAsignacionActiva: (info: AsignacionActivaInfo | null) => void;
    /** Equipo que se va a asignar: solo se avisa si la persona ya tiene uno del mismo tipo */
    equipoId?: number;
    /** false = no avisar de asignaciones vigentes (p. ej. al vender un equipo) */
    verificarAsignacion?: boolean;
}

function iniciales(nombres: string, apellidos: string) {
    const a = nombres?.trim()?.[0] ?? "";
    const b = apellidos?.trim()?.[0] ?? "";
    return (a + b).toUpperCase() || "?";
}

export function BuscadorPersona({ onPersonaEncontrada, onAsignacionActiva, equipoId, verificarAsignacion = true }: BuscadorPersonaProps) {
    const [documento, setDocumento] = useState("");
    const [buscando, setBuscando] = useState(false);
    const [persona, setPersona] = useState<PersonaData | null>(null);
    const [noEncontrado, setNoEncontrado] = useState(false);
    const [verificandoAsignacion, setVerificandoAsignacion] = useState(false);
    const [asignacionActiva, setAsignacionActiva] = useState<AsignacionActivaInfo | null>(null);

    useEffect(() => {
        const delay = setTimeout(() => {
            if (documento.length === 8) {
                buscarPersona(documento);
            } else {
                setPersona(null);
                setNoEncontrado(false);
                setAsignacionActiva(null);
                onPersonaEncontrada(null);
                onAsignacionActiva(null);
            }
        }, 300);
        return () => clearTimeout(delay);
    }, [documento]);

    const buscarPersona = async (dni: string) => {
        setBuscando(true);
        setNoEncontrado(false);

        try {
            const url = `${seguridad.personas.search().url}?documento=${dni}`;
            const response = await fetch(url, {
                headers: { Accept: "application/json", "X-Requested-With": "XMLHttpRequest" },
            });

            if (!response.ok) throw new Error("Error en la búsqueda");

            const data = await response.json();
            let usuarios = [];

            if (Array.isArray(data)) usuarios = data;
            else if (data && typeof data === "object" && data.id) usuarios = [data];
            else if (data && typeof data === "object" && data.data) usuarios = Array.isArray(data.data) ? data.data : [];

            if (usuarios.length > 0) {
                const personaEncontrada = usuarios[0];
                setPersona(personaEncontrada);
                setNoEncontrado(false);
                onPersonaEncontrada(personaEncontrada);
                if (verificarAsignacion) await verificarAsignacionActiva(personaEncontrada.id);
            } else {
                setPersona(null);
                setNoEncontrado(true);
                onPersonaEncontrada(null);
            }
        } catch (error) {
            toast.error("Error al buscar la persona");
            setNoEncontrado(true);
        } finally {
            setBuscando(false);
        }
    };

    const verificarAsignacionActiva = async (personaId: number) => {
        setVerificandoAsignacion(true);
        try {
            const consulta = equipoId ? `?equipo_id=${equipoId}` : '';
            const response = await fetch(`/inventario/asignaciones/verificar-activa/${personaId}${consulta}`, {
                headers: { Accept: "application/json", "X-Requested-With": "XMLHttpRequest" },
            });
            if (!response.ok) return;
            const result = await response.json();
            const info = result.tiene_asignacion ? result.asignacion : null;
            setAsignacionActiva(info);
            onAsignacionActiva(info);
        } catch (error) {
            console.error("Error verificando asignación activa:", error);
        } finally {
            setVerificandoAsignacion(false);
        }
    };

    const limpiar = () => {
        setDocumento("");
        setPersona(null);
        setNoEncontrado(false);
        setAsignacionActiva(null);
        onPersonaEncontrada(null);
        onAsignacionActiva(null);
    };

    return (
        <div className="space-y-2">
            <Label htmlFor="documento" className="text-sm font-medium text-foreground flex items-center gap-2">
                <Search className="h-4 w-4" />
                Documento de identidad
            </Label>

            <div
                className={cn(
                    "rounded-lg border-2 transition-all overflow-hidden",
                    persona && "border-emerald-400 dark:border-emerald-700",
                    noEncontrado && "border-destructive/50",
                    !persona && !noEncontrado && "border-muted"
                )}
            >
                <div className="relative flex items-center">
                    <Input
                        id="documento"
                        type="text"
                        inputMode="numeric"
                        placeholder="DNI · 8 dígitos"
                        value={documento}
                        onChange={(e) => setDocumento(e.target.value.replace(/\D/g, ""))}
                        maxLength={8}
                        disabled={buscando}
                        className="border-0 shadow-none pl-4 pr-10 focus-visible:ring-0 rounded-none text-base h-12"
                    />
                    {buscando && <Loader2 className="absolute right-3 h-5 w-5 animate-spin text-muted-foreground" />}
                    {documento.length > 0 && !buscando && (
                        <button onClick={limpiar} type="button" className="absolute right-2.5 p-1 rounded-full hover:bg-muted transition-colors">
                            <X className="h-4 w-4 text-muted-foreground" />
                        </button>
                    )}
                </div>

                {persona && (
                    <div className="flex items-start gap-3 px-4 py-3 bg-emerald-50/80 dark:bg-emerald-950/20 border-t-2 border-emerald-400 dark:border-emerald-700">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white text-sm font-semibold">
                            {iniciales(persona.nombres, persona.apellidos)}
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="text-base font-medium leading-tight truncate">
                                {persona.nombres} {persona.apellidos}
                            </p>
                            <p className="text-sm text-muted-foreground truncate">{persona.correo}</p>
                            <div className="flex flex-wrap items-center gap-3 mt-1.5 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1.5 min-w-0">
                                    <Briefcase className="h-3.5 w-3.5 shrink-0" />
                                    <span className="truncate">{persona.cargo?.nombre ?? "Sin cargo"}</span>
                                </span>
                                <span className="flex items-center gap-1.5 min-w-0">
                                    <Building2 className="h-3.5 w-3.5 shrink-0" />
                                    <span className="truncate">{persona.empresa?.abreviatura ?? "—"}</span>
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <p className={cn("text-sm", noEncontrado ? "text-destructive" : "text-muted-foreground")}>
                {noEncontrado
                    ? "No se encontró ninguna persona activa con ese documento."
                    : documento.length > 0 && documento.length < 8
                    ? `Faltan ${8 - documento.length} dígitos`
                    : "Escribe los 8 dígitos del DNI para buscar automáticamente."}
            </p>

            {verificandoAsignacion && (
                <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-muted/50 text-xs text-muted-foreground">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Verificando si ya tiene un equipo asignado...
                </div>
            )}

            {!verificandoAsignacion && asignacionActiva && (
                <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 text-xs text-amber-700 dark:text-amber-400">
                    <span>
                        Ya tiene {asignacionActiva.tipo_activo ? `un(a) ${asignacionActiva.tipo_activo.toLowerCase()}` : 'un equipo del mismo tipo'}:{' '}
                        <span className="font-medium">{asignacionActiva.equipo_etiqueta}</span>, asignado desde {asignacionActiva.fecha_asignacion}
                    </span>
                </div>
            )}
        </div>
    );
}