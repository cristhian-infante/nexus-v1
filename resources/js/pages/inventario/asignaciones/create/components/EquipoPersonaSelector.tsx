// resources/js/pages/inventario/asignaciones/create/components/EquipoPersonaSelector.tsx

import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Scan, UserPlus } from 'lucide-react';
import { SearchableSelect } from '@/components/ui/searchable-select';
import { useIsMobile } from '@/hooks/use-mobile';

interface Props {
    equipos: any[];
    personas: any[];
    equipoId: string;
    personaId: string;
    onEquipoChange: (v: string) => void;
    onPersonaChange: (v: string) => void;
    onScannerOpen: () => void;
    onCrearPersonaOpen: () => void;
    errors: Record<string, string>;
    disabled?: boolean;
}

export function EquipoPersonaSelector({
    equipos,
    personas,
    equipoId,
    personaId,
    onEquipoChange,
    onPersonaChange,
    onScannerOpen,
    onCrearPersonaOpen,
    errors,
    disabled,
}: Props) {
    const isMobile = useIsMobile();

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Equipo */}
            <div className="space-y-1.5">
                <Label className="text-sm font-medium required">Equipo</Label>
                <div className="flex gap-2">
                    <div className="flex-1">
                        <SearchableSelect
                            id="equipo_id"
                            value={equipoId}
                            onValueChange={onEquipoChange}
                            options={equipos}
                            getDisplayName={(o) =>
                                `${o.etiqueta} - ${o.fabricante?.nombre ?? ''} ${o.modelo?.nombre ?? ''} (${o.estado})`
                            }
                            placeholder="Buscar equipo..."
                            searchPlaceholder="Buscar por etiqueta o modelo..."
                            disabled={disabled}
                            error={errors.equipo_id}
                            required
                        />
                    </div>
                    {isMobile && (
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={onScannerOpen}
                            className="h-10 w-10 flex-shrink-0"
                        >
                            <Scan className="h-5 w-5" />
                        </Button>
                    )}
                </div>
            </div>

            {/* Persona */}
            <div className="space-y-1.5">
                <Label className="text-sm font-medium required">Persona</Label>
                <div className="flex gap-2">
                    <div className="flex-1">
                        <SearchableSelect
                            id="persona_id"
                            value={personaId}
                            onValueChange={onPersonaChange}
                            options={personas}
                            getDisplayName={(o) =>
                                `${o.apellidos} ${o.nombres} (${o.numero_documento ?? 'Sin DNI'})${o.cargo ? ` • ${o.cargo.nombre}` : ''}`
                            }
                            placeholder="Buscar persona..."
                            searchPlaceholder="Buscar por nombre, apellido o DNI..."
                            disabled={disabled}
                            error={errors.persona_id}
                            required
                        />
                    </div>
                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={onCrearPersonaOpen}
                        className="h-10 w-10 flex-shrink-0"
                        title="Crear nueva persona"
                    >
                        <UserPlus className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
    );
}