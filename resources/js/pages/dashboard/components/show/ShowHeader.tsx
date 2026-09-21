// resources/js/pages/dashboard/components/show/ShowHeader.tsx
import { router } from '@inertiajs/react';
import { ArrowLeft, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { getEstadoColor, getEstadoLabel } from '../../helpers';
import { dashboard } from '@/routes';
import type { Equipo } from '../../types';

interface ShowHeaderProps {
    equipo: Equipo;
}

export function ShowHeader({ equipo }: ShowHeaderProps) {
    // Título: "Laptop · Lenovo"
    const titulo = [equipo.tipo_activo?.nombre, equipo.fabricante?.nombre]
        .filter(Boolean)
        .join(' · ') || 'Equipo';

    // Subtítulo: modelo
    const subtitulo = equipo.modelo?.nombre || null;

    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => router.visit(dashboard())}
                    className="mt-0.5 shrink-0"
                    aria-label="Volver al dashboard"
                >
                    <ArrowLeft className="h-4 w-4" />
                </Button>

                <div className="min-w-0">
                    <h1 className="truncate text-2xl font-bold tracking-tight">
                        {titulo}
                    </h1>
                    {subtitulo && (
                        <p className="truncate text-sm text-muted-foreground">
                            {subtitulo}
                        </p>
                    )}
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1 font-mono">
                            <Tag className="h-3 w-3" />
                            {equipo.etiqueta}
                        </span>
                        {equipo.numero_serie && (
                            <>
                                <span className="text-muted-foreground/40">·</span>
                                <span className="font-mono">S/N {equipo.numero_serie}</span>
                            </>
                        )}
                    </div>
                </div>
            </div>

            <Badge className={cn('shrink-0', getEstadoColor(equipo.estado))}>
                {getEstadoLabel(equipo.estado)}
            </Badge>
        </div>
    );
}