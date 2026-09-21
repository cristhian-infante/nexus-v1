// resources/js/pages/inventario/actas/components/ActaTimeline.tsx
import { Card } from '@/components/ui/card';
import { Clock } from 'lucide-react';
import { Acta } from '../types/types';

interface Props {
    acta: Acta;
}

type StepState = 'done' | 'current' | 'rejected' | 'todo';

interface Step {
    label: string;
    date?: string | null;
    detail?: string | null;
    hash?: string | null;
    state: StepState;
}

const formatearFecha = (fecha?: string | null) =>
    fecha
        ? new Date(fecha).toLocaleString('es-PE', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
          })
        : null;

export function ActaTimeline({ acta }: Props) {
    const steps: Step[] = [
        {
            label: 'Creada',
            date: formatearFecha(acta.created_at),
            state: 'done',
        },
    ];

    if (acta.estado_aprobacion === 'PENDIENTE') {
        steps.push({
            label: 'Pendiente de firma',
            date: 'Esperando al beneficiario',
            state: 'current',
        });
        steps.push({ label: 'Aprobada', state: 'todo' });
    } else if (acta.estado_aprobacion === 'APROBADO') {
        steps.push({
            label: 'Aprobada',
            date: formatearFecha(acta.fecha_aprobacion),
            hash: acta.hash_documento,
            state: 'done',
        });
    } else if (acta.estado_aprobacion === 'RECHAZADO') {
        steps.push({
            label: 'Rechazada',
            date: formatearFecha(acta.fecha_rechazo),
            detail: acta.motivo_rechazo,
            state: 'rejected',
        });
    }

    return (
        <Card className="overflow-hidden">
            <div className="flex items-center gap-2.5 px-4 py-3 border-b">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <h3 className="text-sm font-semibold">Estado del acta</h3>
            </div>

            <div className="p-4">
                {steps.map((step, i) => (
                    <div key={step.label} className="flex gap-3">
                        <div className="flex flex-col items-center">
                            <span
                                className={`h-2.5 w-2.5 rounded-full shrink-0 mt-1 ${
                                    step.state === 'done'
                                        ? 'bg-emerald-600'
                                        : step.state === 'current'
                                          ? 'bg-amber-500 ring-4 ring-amber-100'
                                          : step.state === 'rejected'
                                            ? 'bg-red-600'
                                            : 'bg-muted-foreground/25'
                                }`}
                            />
                            {i < steps.length - 1 && (
                                <span className="w-px flex-1 bg-border mt-1" />
                            )}
                        </div>
                        <div className={i === steps.length - 1 ? 'pb-0.5' : 'pb-5'}>
                            <p
                                className={`text-sm ${
                                    step.state === 'todo'
                                        ? 'text-muted-foreground'
                                        : 'font-medium text-foreground'
                                }`}
                            >
                                {step.label}
                            </p>
                            {step.date && (
                                <p className="text-xs text-muted-foreground mt-0.5">
                                    {step.date}
                                </p>
                            )}
                            {step.hash && (
                                <p className="text-[11px] font-mono text-muted-foreground mt-1">
                                    Hash: {step.hash.substring(0, 16)}…
                                </p>
                            )}
                            {step.detail && (
                                <p className="text-xs text-red-700 mt-1.5 bg-red-50 border border-red-200 rounded-md px-2 py-1.5">
                                    {step.detail}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
}