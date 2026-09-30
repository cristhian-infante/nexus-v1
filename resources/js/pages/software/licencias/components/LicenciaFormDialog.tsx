// resources/js/pages/software/licencias/components/LicenciaFormDialog.tsx
import { useEffect, useState } from 'react';
import { useForm, usePage } from '@inertiajs/react';
import { Eye, EyeOff } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { SearchableSelect } from '@/components/ui/searchable-select';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import licencias from '@/routes/licencias';
import type { Licencia, LicenciasPageProps, SoftwareOpcion } from '../types';

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    licencia?: Licencia | null;
}

const valoresIniciales = (l: Licencia | null) => ({
    software_id: l?.software_id ? String(l.software_id) : '',
    tipo_licencia: l?.tipo_licencia ?? '',
    // La clave guardada nunca llega al navegador: al editar, vacío = conservar la actual
    clave: '',
    cantidad_puestos: l?.cantidad_puestos ? String(l.cantidad_puestos) : '1',
    proveedor: l?.proveedor ?? '',
    numero_documento: l?.numero_documento ?? '',
    documento_url: l?.documento_url ?? '',
    costo: l?.costo ?? '',
    moneda: l?.moneda ?? 'PEN',
    fecha_adquisicion: l?.fecha_adquisicion ?? '',
    fecha_inicio: l?.fecha_inicio ?? '',
    fecha_vencimiento: l?.fecha_vencimiento ?? '',
    observaciones: l?.observaciones ?? '',
});

export default function LicenciaFormDialog({ open, onOpenChange, licencia = null }: Props) {
    const { softwareOpciones, tiposLicencia } = usePage<LicenciasPageProps>().props;
    const esEdicion = !!licencia;
    const [verClave, setVerClave] = useState(false);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm(valoresIniciales(licencia));
    const esSuscripcion = data.tipo_licencia === 'suscripcion';

    useEffect(() => {
        if (open) {
            if (licencia) setData(valoresIniciales(licencia));
            else reset();
            clearErrors();
            setVerClave(false);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, licencia]);

    const enviar = (e: React.FormEvent) => {
        e.preventDefault();
        const opciones = { preserveScroll: true, onSuccess: () => onOpenChange(false) };
        if (esEdicion) put(licencias.update.url(licencia.id), opciones);
        else post(licencias.store.url(), opciones);
    };

    const campo = (id: keyof typeof data, label: string, input: React.ReactNode, requerido = false, ayuda?: string) => (
        <div className="space-y-1.5">
            <Label htmlFor={id} className={requerido ? 'required' : ''}>
                {label}
            </Label>
            {input}
            {ayuda && !errors[id] && <p className="text-xs text-muted-foreground">{ayuda}</p>}
            {errors[id] && <p className="text-xs text-red-500">{errors[id]}</p>}
        </div>
    );

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>{esEdicion ? 'Editar licencia' : 'Nueva licencia'}</DialogTitle>
                    <DialogDescription>Una licencia es una compra o contrato: una clave con cierta cantidad de puestos.</DialogDescription>
                </DialogHeader>

                <form onSubmit={enviar} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            {campo(
                                'software_id',
                                'Software',
                                <SearchableSelect
                                    id="software_id"
                                    value={data.software_id}
                                    onValueChange={(v) => setData('software_id', v)}
                                    options={softwareOpciones}
                                    placeholder="Seleccionar software..."
                                    getDisplayName={(o: SoftwareOpcion) => `${o.nombre} · ${o.tipo}${o.requiere_licencia ? '' : ' (no marcado como licenciado)'}`}
                                />,
                                true,
                            )}
                        </div>

                        {campo(
                            'tipo_licencia',
                            'Tipo de licencia',
                            <Select value={data.tipo_licencia} onValueChange={(v) => setData('tipo_licencia', v as typeof data.tipo_licencia)}>
                                <SelectTrigger id="tipo_licencia" className="w-full">
                                    <SelectValue placeholder="Seleccionar..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {tiposLicencia.map((t) => (
                                        <SelectItem key={t.value} value={t.value}>
                                            {t.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>,
                            true,
                        )}

                        {campo(
                            'cantidad_puestos',
                            'Cantidad de puestos',
                            <Input id="cantidad_puestos" type="number" min={1} value={data.cantidad_puestos} onChange={(e) => setData('cantidad_puestos', e.target.value)} />,
                            true,
                            'En cuántos equipos se puede instalar',
                        )}

                        <div className="sm:col-span-2">
                            {campo(
                                'clave',
                                'Clave de licencia',
                                <div className="relative">
                                    <Input
                                        id="clave"
                                        type={verClave ? 'text' : 'password'}
                                        autoComplete="off"
                                        value={data.clave}
                                        onChange={(e) => setData('clave', e.target.value)}
                                        placeholder={esEdicion && licencia?.tiene_clave ? '•••••• (dejar vacío para conservar la actual)' : 'XXXXX-XXXXX-XXXXX-XXXXX-XXXXX'}
                                        className="pr-10 font-mono"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setVerClave((v) => !v)}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                        aria-label={verClave ? 'Ocultar clave' : 'Mostrar clave'}
                                    >
                                        {verClave ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>,
                                false,
                                'Se guarda cifrada. Solo usuarios con permiso pueden verla.',
                            )}
                        </div>

                        {campo('proveedor', 'Proveedor', <Input id="proveedor" value={data.proveedor} onChange={(e) => setData('proveedor', e.target.value)} />)}
                        {campo(
                            'numero_documento',
                            'N° factura / orden',
                            <Input id="numero_documento" value={data.numero_documento} onChange={(e) => setData('numero_documento', e.target.value)} />,
                        )}
                        <div className="sm:col-span-2">
                            {campo(
                                'documento_url',
                                'Enlace al archivo de la factura / orden',
                                <Input
                                    id="documento_url"
                                    type="url"
                                    inputMode="url"
                                    value={data.documento_url}
                                    onChange={(e) => setData('documento_url', e.target.value.trim())}
                                    placeholder="https://oceanoseafood.sharepoint.com/..."
                                />,
                                false,
                                'Pega el enlace de SharePoint, OneDrive, Drive o del PDF. Se previsualiza en “Ver detalles”.',
                            )}
                        </div>

                        {campo(
                            'costo',
                            'Costo',
                            <div className="flex gap-2">
                                <Select value={data.moneda} onValueChange={(v) => setData('moneda', v as 'PEN' | 'USD')}>
                                    <SelectTrigger className="w-24" aria-label="Moneda">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="PEN">S/</SelectItem>
                                        <SelectItem value="USD">US$</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Input id="costo" type="number" min={0} step="0.01" value={data.costo} onChange={(e) => setData('costo', e.target.value)} />
                            </div>,
                        )}
                        {campo(
                            'fecha_adquisicion',
                            'Fecha de adquisición',
                            <Input id="fecha_adquisicion" type="date" value={data.fecha_adquisicion} onChange={(e) => setData('fecha_adquisicion', e.target.value)} />,
                        )}

                        {campo('fecha_inicio', 'Inicio de vigencia', <Input id="fecha_inicio" type="date" value={data.fecha_inicio} onChange={(e) => setData('fecha_inicio', e.target.value)} />)}
                        {campo(
                            'fecha_vencimiento',
                            'Vencimiento',
                            <Input id="fecha_vencimiento" type="date" value={data.fecha_vencimiento} onChange={(e) => setData('fecha_vencimiento', e.target.value)} />,
                            esSuscripcion,
                            esSuscripcion ? 'Obligatorio en suscripciones' : 'Vacío si no vence (perpetua, OEM)',
                        )}

                        <div className="sm:col-span-2">
                            {campo(
                                'observaciones',
                                'Observaciones',
                                <Textarea id="observaciones" rows={2} value={data.observaciones} onChange={(e) => setData('observaciones', e.target.value)} />,
                            )}
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={processing}>
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Guardando...' : esEdicion ? 'Actualizar' : 'Registrar'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
