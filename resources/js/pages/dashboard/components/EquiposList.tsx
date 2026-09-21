// resources/js/pages/dashboard/components/EquiposList.tsx
import { useState } from 'react';
import { Package } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { EquipoCard } from './EquipoCard';
import type { Asignacion } from '../types';

interface EquiposListProps {
    asignaciones: Asignacion[];
}

export function EquiposList({ asignaciones }: EquiposListProps) {
    const [expandedEquipo, setExpandedEquipo] = useState<number | null>(null);

    if (asignaciones.length === 0) {
        return (
            <Card className="border-dashed shadow-none">
                <CardContent className="flex flex-col items-center justify-center gap-3 py-16 text-center">
                    <div className="rounded-full bg-muted p-4">
                        <Package className="h-8 w-8 text-muted-foreground/50" />
                    </div>
                    <div className="space-y-1">
                        <p className="font-medium">No hay equipos asignados</p>
                        <p className="text-sm text-muted-foreground">
                            Cuando se te asigne un equipo aparecerá aquí.
                        </p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-5">
            {asignaciones.map((asignacion) => (
                <EquipoCard
                    key={asignacion.id}
                    asignacion={asignacion}
                    isExpanded={expandedEquipo === asignacion.id}
                    onToggle={() => setExpandedEquipo(
                        expandedEquipo === asignacion.id ? null : asignacion.id
                    )}
                />
            ))}
        </div>
    );
}