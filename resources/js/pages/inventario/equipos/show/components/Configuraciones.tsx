// resources/js/pages/inventario/equipos/components/show/Configuraciones.tsx
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, Pencil, Settings, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import ToggleSi from '@/components/ui/ToggleSi';
import inventario from '@/routes/inventario';
import { router } from '@inertiajs/react';
import { Equipo } from '../../types';

interface ConfiguracionesProps {
    equipo: Equipo;
}

const ToggleItem = ({ label, value }: { label: string; value: boolean | undefined }) => (
    <div className="flex items-center justify-between py-1 border-b border-border last:border-0">
        <span className="text-xs text-muted-foreground">{label}</span>
        <ToggleSi value={value} />
    </div>
);

const InfoRow = ({
    label,
    value,
    icon: Icon,
}: {
    label: string;
    value: React.ReactNode;
    icon?: any;
}) => (
    <div className="flex items-start py-1.5 border-b border-border last:border-0">
        <div className="w-32 flex-shrink-0 flex items-center gap-1.5">
            {Icon && <Icon className="h-3.5 w-3.5 text-muted-foreground" />}
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                {label}
            </span>
        </div>
        <div className="flex-1 text-xs text-foreground font-medium break-all">
            {value || <span className="text-muted-foreground">-</span>}
        </div>
    </div>
);

const configs = [
    { key: 'bloqueo_usb', label: 'Bloqueo USB' },
    { key: 'controles_basc', label: 'Controles BASC' },
    { key: 'onedrive', label: 'OneDrive' },
    { key: 'siga', label: 'SIGA' },
    { key: 'disco_x', label: 'Disco X' },
    { key: 'bartender', label: 'Bartender' },
] as const;

const formatFecha = (date: string | null | undefined): string => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('es-PE', {
        timeZone: 'America/Lima',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    });
};

export default function Configuraciones({ equipo }: ConfiguracionesProps) {
    const checklist = equipo.checklist_seguridad ?? null;
    const [editOpen, setEditOpen] = useState(false);
    const [saving, setSaving] = useState(false);

    const buildForm = () => ({
        bloqueo_usb: checklist?.bloqueo_usb ?? false,
        controles_basc: checklist?.controles_basc ?? false,
        onedrive: checklist?.onedrive ?? false,
        siga: checklist?.siga ?? false,
        disco_x: checklist?.disco_x ?? false,
        bartender: checklist?.bartender ?? false,
    });

    const [form, setForm] = useState(buildForm());

    const handleEditar = () => {
        setForm(buildForm());
        setEditOpen(true);
    };

    const handleGuardar = () => {
        setSaving(true);
        router.put(
            inventario.equipos.configuraciones.update(equipo.id),
            form,
            {
                preserveScroll: true,
                onSuccess: () => setEditOpen(false),
                onError: (errors) => console.error(errors),
                onFinish: () => setSaving(false),
            }
        );
    };

    return (
        <>
            <Card className="shadow-sm border">
                <CardHeader className="relative pb-1.5 bg-muted/30 rounded-t-lg">
                    <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                        <Settings className="h-4 w-4 text-primary" />
                        Configuraciones
                    </CardTitle>

                    <TooltipProvider delayDuration={200}>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={handleEditar}
                                    className="absolute top-1.5 right-2 h-7 w-7 text-primary hover:bg-primary/10 cursor-pointer"
                                >
                                    <Pencil className="h-3.5 w-3.5" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent side="top">
                                <p>Editar configuración</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </CardHeader>

                <CardContent className="pt-3">
                    <div className="grid grid-cols-2 gap-x-4">
                        {configs.map((config) => (
                            <ToggleItem
                                key={config.key}
                                label={config.label}
                                value={checklist?.[config.key as keyof typeof checklist] as boolean | undefined}
                            />
                        ))}
                    </div>

                    {checklist && (
                        <div className="mt-3 pt-2 border-t border-border">
                            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                                Última verificación
                            </p>
                            <p className="text-xs mt-0.5 text-foreground bg-primary/5 p-1.5 rounded">
                                {formatFecha(checklist.fecha_verificacion)}
                                {checklist.verificador?.name && ` • Verificado por: ${checklist.verificador.name}`}
                            </p>
                        </div>
                    )}

                    <div className="mt-3 pt-2 border-t border-border flex justify-between text-[10px] text-muted-foreground bg-muted/40 p-1.5 rounded">
                        <InfoRow label="Creado" value={formatFecha(equipo.created_at)} icon={Calendar} />
                        <InfoRow label="Actualizado" value={formatFecha(equipo.updated_at)} icon={Clock} />
                    </div>
                </CardContent>
            </Card>

            {/* DIALOG DE EDICIÓN */}
            <Dialog open={editOpen} onOpenChange={setEditOpen}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Settings className="h-4 w-4 text-primary" />
                            Editar configuración
                        </DialogTitle>
                        <DialogDescription>
                            Modifica las configuraciones de seguridad del equipo {equipo.etiqueta}.
                            La fecha y el verificador se registrarán automáticamente.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4 py-2">
                        <div className="grid grid-cols-2 gap-3">
                            {configs.map((config) => (
                                <div
                                    key={config.key}
                                    className="flex items-center justify-between p-2 rounded-md border border-border"
                                >
                                    <Label htmlFor={config.key} className="text-xs cursor-pointer">
                                        {config.label}
                                    </Label>
                                    <Switch
                                        id={config.key}
                                        checked={form[config.key]}
                                        onCheckedChange={(checked) =>
                                            setForm((prev) => ({
                                                ...prev,
                                                [config.key]: checked,
                                            }))
                                        }
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setEditOpen(false)} disabled={saving}>
                            Cancelar
                        </Button>
                        <Button onClick={handleGuardar} disabled={saving}>
                            {saving ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Guardando...
                                </>
                            ) : (
                                'Guardar cambios'
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}