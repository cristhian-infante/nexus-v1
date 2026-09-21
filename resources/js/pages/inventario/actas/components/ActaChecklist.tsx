// resources/js/pages/inventario/actas/components/ActaChecklist.tsx
import { Card } from '@/components/ui/card';
import { Check, Settings } from 'lucide-react';
import { ChecklistConfiguracion } from '../types/types';

interface Props {
    checklist: ChecklistConfiguracion | null;
}

const LABELS: Record<keyof ChecklistConfiguracion, string> = {
    usuario_admin: 'Usuario administrador',
    vpn: 'VPN',
    office: 'Office',
    siga: 'ERP SIGA',
    antivirus: 'Antivirus',
};

export function ActaChecklist({ checklist }: Props) {
    if (!checklist) return null;

    const keys = Object.keys(LABELS) as Array<keyof ChecklistConfiguracion>;
    const completados = keys.filter((k) => checklist[k]).length;
    const total = keys.length;
    const porcentaje = total === 0 ? 0 : Math.round((completados / total) * 100);

    return (
        <Card className="overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-2.5 px-4 py-2.5 border-b">
                <Settings className="h-4 w-4 text-muted-foreground" />
                <h3 className="text-sm font-semibold">Checklist de configuración</h3>
                <span className="ml-auto text-xs text-muted-foreground">
                    {completados}/{total} completado
                </span>
            </div>

            <div className="p-4 space-y-3">
                {/* Barra de progreso */}
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                    <div
                        className={`h-full rounded-full transition-all ${
                            porcentaje === 100 ? 'bg-emerald-600' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${porcentaje}%` }}
                    />
                </div>

                {/* Items en 2 columnas */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                    {keys.map((key) => {
                        const checked = checklist[key];
                        return (
                            <div
                                key={key}
                                className={`flex items-center gap-2.5 py-2 border-b text-xs last:border-0 ${
                                    checked ? 'text-foreground' : 'text-muted-foreground'
                                }`}
                            >
                                <span
                                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                                        checked
                                            ? 'bg-emerald-100 text-emerald-700'
                                            : 'border border-muted-foreground/30'
                                    }`}
                                >
                                    {checked && (
                                        <Check
                                            className="h-2.5 w-2.5"
                                            strokeWidth={3}
                                        />
                                    )}
                                </span>
                                <span className="truncate">{LABELS[key]}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </Card>
    );
}