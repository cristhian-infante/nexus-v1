// resources/js/pages/inventario/asignaciones/components/form/ChecklistConfiguracion.tsx
// Checklist de configuraciones del acta de entrega: se marca al asignar y sale en el acta y su PDF.
import { Settings } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import type { ChecklistActa } from '../../types';

const ITEMS: { clave: keyof ChecklistActa; label: string }[] = [
    { clave: 'usuario_admin', label: 'Usuario administrador' },
    { clave: 'vpn', label: 'VPN' },
    { clave: 'office', label: 'Office' },
    { clave: 'siga', label: 'ERP SIGA' },
    { clave: 'antivirus', label: 'Antivirus' },
];

/**
 * Punto de partida según lo que ya se sabe del equipo (antivirus, Office, VPN instalados).
 * Quien asigna revisa y corrige antes de enviar.
 */
export function checklistInicial(equipo?: unknown): ChecklistActa {
    const e = (equipo ?? {}) as {
        vpn?: string | null;
        antivirus?: unknown;
        aplicaciones?: { nombre?: string; nombre_mostrar?: string | null }[];
        software?: {
            nombre?: string;
            nombre_mostrar?: string | null;
            es_antivirus?: boolean;
        }[];
    };
    const programas = [...(e.aplicaciones ?? []), ...(e.software ?? [])];
    const tiene = (texto: string) =>
        programas.some((p) =>
            `${p.nombre ?? ''} ${p.nombre_mostrar ?? ''}`
                .toLowerCase()
                .includes(texto),
        );

    return {
        usuario_admin: true,
        vpn: Boolean(e.vpn),
        office: tiene('office'),
        siga: tiene('siga'),
        antivirus:
            Boolean(e.antivirus) ||
            (e.software ?? []).some((s) => s.es_antivirus),
    };
}

/** Agrega el checklist al envío (checklist[vpn]=1…). */
export function agregarChecklist(formData: FormData, checklist: ChecklistActa) {
    (Object.keys(checklist) as (keyof ChecklistActa)[]).forEach((clave) => {
        formData.append(`checklist[${clave}]`, checklist[clave] ? '1' : '0');
    });
}

export function ChecklistConfiguracion({
    valor,
    onChange,
    disabled,
}: {
    valor: ChecklistActa;
    onChange: (valor: ChecklistActa) => void;
    disabled?: boolean;
}) {
    const hechos = ITEMS.filter((i) => valor[i.clave]).length;

    return (
        <Card className="gap-0 py-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b px-4 py-3">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                    <Settings className="size-4 text-muted-foreground" />
                    Checklist de configuración
                </CardTitle>
                <span className="text-xs text-muted-foreground tabular-nums">
                    {hechos}/{ITEMS.length} completado
                </span>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-x-6 gap-y-1 px-4 py-3 sm:grid-cols-2">
                {ITEMS.map((item) => (
                    <Label
                        key={item.clave}
                        htmlFor={`checklist_${item.clave}`}
                        className="flex cursor-pointer items-center gap-2.5 rounded-md px-1 py-2 font-normal hover:bg-muted/50"
                    >
                        <Checkbox
                            id={`checklist_${item.clave}`}
                            checked={valor[item.clave]}
                            onCheckedChange={(v) =>
                                onChange({ ...valor, [item.clave]: v === true })
                            }
                            disabled={disabled}
                        />
                        {item.label}
                    </Label>
                ))}
            </CardContent>
        </Card>
    );
}
