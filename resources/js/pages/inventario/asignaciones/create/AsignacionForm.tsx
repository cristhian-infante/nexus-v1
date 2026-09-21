// resources/js/pages/inventario/asignaciones/create/components/AsignacionForm.tsx

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { Package } from 'lucide-react';
import { EquipoPersonaSelector } from './components/EquipoPersonaSelector';

interface Props {
    equipos: any[];
    personas: any[];
    equipoId: string;
    personaId: string;
    fechaAsignacion: string;
    motivo: string;
    notas: string;
    onEquipoChange: (v: string) => void;
    onPersonaChange: (v: string) => void;
    onFechaChange: (v: string) => void;
    onMotivoChange: (v: string) => void;
    onNotasChange: (v: string) => void;
    onScannerOpen: () => void;
    onCrearPersonaOpen: () => void;
    errors: Record<string, string>;
    disabled?: boolean;
}

export function AsignacionForm({
    equipos, personas, equipoId, personaId, fechaAsignacion, motivo, notas,
    onEquipoChange, onPersonaChange, onFechaChange, onMotivoChange, onNotasChange,
    onScannerOpen, onCrearPersonaOpen, errors, disabled,
}: Props) {
    return (
        <Card className="shadow-sm">
            <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    Datos de la Asignación
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <EquipoPersonaSelector
                    equipos={equipos}
                    personas={personas}
                    equipoId={equipoId}
                    personaId={personaId}
                    onEquipoChange={onEquipoChange}
                    onPersonaChange={onPersonaChange}
                    onScannerOpen={onScannerOpen}
                    onCrearPersonaOpen={onCrearPersonaOpen}
                    errors={errors}
                    disabled={disabled}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <Label htmlFor="fecha_asignacion" className="text-sm font-medium">
                            Fecha de Asignación
                        </Label>
                        <Input
                            id="fecha_asignacion"
                            type="date"
                            value={fechaAsignacion}
                            onChange={(e) => onFechaChange(e.target.value)}
                            className="h-10"
                            disabled={disabled}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <Label className="text-sm font-medium">Motivo Asignación</Label>
                        <Select value={motivo} onValueChange={onMotivoChange} disabled={disabled}>
                            <SelectTrigger className="h-10 w-full">
                                <SelectValue placeholder="Seleccione un motivo" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Nuevo ingreso">Nuevo Ingreso</SelectItem>
                                <SelectItem value="Renovación">Renovación</SelectItem>
                                <SelectItem value="Cambio de equipo">Cambio de Equipo</SelectItem>
                                <SelectItem value="Asignación por temporal">Asignación por Temporal</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.motivo && <p className="text-xs text-red-500">{errors.motivo}</p>}
                    </div>
                </div>

                <div className="space-y-1.5">
                    <Label htmlFor="notas" className="text-sm font-medium">Notas</Label>
                    <Textarea
                        id="notas"
                        value={notas}
                        onChange={(e) => onNotasChange(e.target.value)}
                        placeholder="Observaciones adicionales..."
                        className="min-h-[60px]"
                        disabled={disabled}
                    />
                    {errors.notas && <p className="text-xs text-red-500">{errors.notas}</p>}
                </div>
            </CardContent>
        </Card>
    );
}