// components/inventario/asignaciones/DatosAsignacion.tsx

import { CalendarIcon, AlertTriangle, Monitor, Network, UserPlus2 } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";

interface DatosAsignacionProps {
    fechaAsignacion: Date;
    onFechaAsignacionChange: (date: Date) => void;
    fechaDevolucionEstimada: Date | undefined;
    onFechaDevolucionEstimadaChange: (date: Date | undefined) => void;
    tipoAsignacion: string;
    onTipoAsignacionChange: (tipo: string) => void;
    tipoActivo?: { nombre?: string } | string;
    onTipoActivoChange?: (tipo: string) => void;

    // 👇 NUEVAS props
    nombrePc: string;
    onNombrePcChange: (value: string) => void;
    nombreUsuarioPc: string;
    onNombreUsuarioPcChange: (value: string) => void;
}

export function DatosAsignacion({
    fechaAsignacion,
    onFechaAsignacionChange,
    fechaDevolucionEstimada,
    onFechaDevolucionEstimadaChange,
    tipoAsignacion,
    onTipoAsignacionChange,
    tipoActivo,
    onTipoActivoChange,
    nombrePc,
    onNombrePcChange,
    nombreUsuarioPc,
    onNombreUsuarioPcChange,
}: DatosAsignacionProps) {
    const nombreTipoActivo = typeof tipoActivo === "string" ? tipoActivo : tipoActivo?.nombre;

    return (
        <>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label className="text-sm font-medium text-foreground flex items-center gap-2">
                        <CalendarIcon className="h-4 w-4" />
                        Fecha de asignación
                    </Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start font-normal h-11">
                                <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                                {format(fechaAsignacion, "d MMM yyyy", { locale: es })}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar
                                mode="single"
                                selected={fechaAsignacion}
                                onSelect={(date) => date && onFechaAsignacionChange(date)}
                                locale={es}
                            />
                        </PopoverContent>
                    </Popover>
                </div>

                <div className="space-y-2">
                    <Label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                        <CalendarIcon className="h-4 w-4" />
                        Devolución estimada
                    </Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                variant="outline"
                                className={cn(
                                    "w-full justify-start font-normal h-11",
                                    !fechaDevolucionEstimada && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                                {fechaDevolucionEstimada
                                    ? format(fechaDevolucionEstimada, "d MMM yyyy", { locale: es })
                                    : "Sin definir"}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar
                                mode="single"
                                selected={fechaDevolucionEstimada}
                                onSelect={(date) => {
                                    onFechaDevolucionEstimadaChange(date);
                                    if (!date) onTipoAsignacionChange("ASIGNACION_DIRECTA");
                                    else if (tipoAsignacion === "ASIGNACION_DIRECTA") onTipoAsignacionChange("PRESTAMO_TEMPORAL");
                                }}
                                locale={es}
                                disabled={(date) => date < fechaAsignacion}
                            />
                        </PopoverContent>
                    </Popover>
                </div>

                {(nombreTipoActivo === "Laptop" || nombreTipoActivo === "PC") && (
                    <>
                        <div className="space-y-2">
                            <Label className="text-sm font-medium text-foreground flex items-center gap-2">
                                <UserPlus2 className="h-4 w-4" />
                                Usuario PC
                            </Label>
                            <div className="relative">
                                <UserPlus2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="nombre_usuario_pc"
                                    name="nombre_usuario_pc"
                                    placeholder="Usuario PC"
                                    className="h-11 pl-9"
                                    value={nombreUsuarioPc}
                                    onChange={(e) => onNombreUsuarioPcChange(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-sm font-medium text-foreground flex items-center gap-2">
                                <Network className="h-4 w-4" />
                                Nombre de la PC
                            </Label>
                            <div className="relative">
                                <Network className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="nombre_pc"
                                    name="nombre_pc"
                                    placeholder="Nombre de PC"
                                    className="h-11 pl-9"
                                    value={nombrePc}
                                    onChange={(e) => onNombrePcChange(e.target.value)}
                                />
                            </div>
                        </div>
                    </>
                )}
            </div>

            {fechaDevolucionEstimada && (
                <div className="space-y-2">
                    <Label className="text-sm font-medium text-foreground flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4" />
                        Tipo de asignación
                    </Label>
                    <Select value={tipoAsignacion} onValueChange={onTipoAsignacionChange}>
                        <SelectTrigger className="h-11">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="PRESTAMO_TEMPORAL">Préstamo temporal</SelectItem>
                            <SelectItem value="CAMBIO_EQUIPO">Cambio por daño/actualización</SelectItem>
                            <SelectItem value="ASIGNACION_DIRECTA">Asignación directa</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            )}
        </>
    );
}