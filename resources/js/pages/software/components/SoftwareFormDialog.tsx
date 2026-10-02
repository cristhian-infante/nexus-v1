// resources/js/pages/software/components/SoftwareFormDialog.tsx
import { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import software from '@/routes/software';
import type { OpcionesAplicacion, Software, TipoSoftware } from '../types';
import { useTipoSoftware } from '../hooks/use-tipo-software';

// Radix Select no admite value="" en un item
const SIN_ARQUITECTURA = 'none';
const SIN_VALOR = 'none';

const PLACEHOLDERS: Record<TipoSoftware, { nombre: string; version: string; fabricante: string }> = {
    sistema_operativo: { nombre: 'Ej: Microsoft Windows', version: 'Ej: 11 Pro', fabricante: 'Ej: Microsoft' },
    aplicacion: { nombre: 'Ej: Microsoft Office', version: 'Ej: 2021', fabricante: 'Ej: Microsoft' },
};

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: Software | null;
    onSuccess?: () => void;
}

const valoresIniciales = (item: Software | null) => ({
    nombre: item?.nombre ?? '',
    version: item?.version ?? '',
    fabricante: item?.fabricante ?? '',
    arquitectura: item?.arquitectura ?? '',
    descripcion: item?.descripcion ?? '',
    requiere_licencia: item?.requiere_licencia ?? false,
    estado: item?.estado ?? true,
    es_antivirus: item?.es_antivirus ?? false,
    criticidad: item?.criticidad ?? '',
    tipo_aplicacion: item?.tipo_aplicacion ?? '',
    ciclo_vida: item?.ciclo_vida ?? '',
    stack_front: item?.stack_front ?? '',
    stack_back: item?.stack_back ?? '',
    stack_db: item?.stack_db ?? '',
    infraestructura: item?.infraestructura ?? '',
    mecanismo_despliegue: item?.mecanismo_despliegue ?? '',
    repositorio_url: item?.repositorio_url ?? '',
});

type Valores = ReturnType<typeof valoresIniciales>;

export default function SoftwareFormDialog({ open, onOpenChange, item = null, onSuccess }: Props) {
    const { slug, etiqueta, tipoActual, arquitecturas, opcionesAplicacion } = useTipoSoftware();
    const isEditing = !!item;
    const placeholders = PLACEHOLDERS[tipoActual];

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm(valoresIniciales(item));

    useEffect(() => {
        if (open) {
            if (item) {
                setData(valoresIniciales(item));
            } else {
                reset();
            }
            clearErrors();
        }
    }, [open, item]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const opciones = {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                onOpenChange(false);
                onSuccess?.();
            },
        };

        if (isEditing) {
            put(software.update.url({ tipo: slug, software: item.id }), opciones);
        } else {
            post(software.store.url({ tipo: slug }), opciones);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className={`max-h-[90vh] overflow-y-auto ${opcionesAplicacion ? 'sm:max-w-[720px]' : 'sm:max-w-[560px]'}`}>
                <DialogHeader>
                    <DialogTitle>
                        {isEditing ? `Editar ${etiqueta.toLowerCase()}` : `Nuevo registro: ${etiqueta.toLowerCase()}`}
                    </DialogTitle>
                    <DialogDescription>
                        {isEditing ? 'Actualiza la información del registro' : 'Ingresa los datos del nuevo registro'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Campo id="nombre" label="Nombre" error={errors.nombre} requerido>
                            <Input
                                id="nombre"
                                value={data.nombre}
                                onChange={(e) => setData('nombre', e.target.value)}
                                placeholder={placeholders.nombre}
                                className={errors.nombre ? 'border-red-500' : ''}
                                required
                                autoFocus
                            />
                        </Campo>

                        <Campo id="version" label="Versión" error={errors.version}>
                            <Input
                                id="version"
                                value={data.version}
                                onChange={(e) => setData('version', e.target.value)}
                                placeholder={placeholders.version}
                                className={errors.version ? 'border-red-500' : ''}
                            />
                        </Campo>
                    </div>

                    {/* El nombre a mostrar no se escribe: es nombre + versión */}
                    <div className="rounded-md border border-dashed bg-muted/30 px-3 py-2">
                        <p className="text-xs text-muted-foreground">Se mostrará en equipos y actas como</p>
                        <p className="truncate text-sm font-medium">
                            {[data.nombre, data.version].map((v) => v.trim()).filter(Boolean).join(' ') || '—'}
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Campo id="fabricante" label="Fabricante" error={errors.fabricante}>
                            <Input
                                id="fabricante"
                                value={data.fabricante}
                                onChange={(e) => setData('fabricante', e.target.value)}
                                placeholder={placeholders.fabricante}
                            />
                        </Campo>

                        <Campo id="arquitectura" label="Arquitectura" error={errors.arquitectura}>
                            <Select
                                value={data.arquitectura || SIN_ARQUITECTURA}
                                onValueChange={(v) => setData('arquitectura', v === SIN_ARQUITECTURA ? '' : v)}
                            >
                                <SelectTrigger id="arquitectura" className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value={SIN_ARQUITECTURA}>Sin especificar</SelectItem>
                                    {arquitecturas.map((a) => (
                                        <SelectItem key={a} value={a}>
                                            {a}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Campo>
                    </div>

                    <Campo id="descripcion" label="Descripción" error={errors.descripcion}>
                        <Textarea
                            id="descripcion"
                            value={data.descripcion}
                            onChange={(e) => setData('descripcion', e.target.value)}
                            rows={3}
                        />
                    </Campo>

                    <div className="flex items-center justify-between rounded-md border p-3">
                        <div>
                            <Label htmlFor="requiere_licencia">Requiere licencia</Label>
                            <p className="text-xs text-muted-foreground">
                                Actívalo si se compra una licencia para poder usarlo
                            </p>
                        </div>
                        <Switch
                            id="requiere_licencia"
                            checked={data.requiere_licencia}
                            onCheckedChange={(v) => setData('requiere_licencia', v)}
                        />
                    </div>

                    {opcionesAplicacion && (
                        <FichaAplicacion
                            opciones={opcionesAplicacion}
                            data={data}
                            errors={errors}
                            setCampo={(campo, valor) => setData(campo, valor as never)}
                        />
                    )}

                    <div className="flex justify-end gap-2 pt-2">
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={processing}>
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? (
                                <>
                                    <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                    {isEditing ? 'Actualizando...' : 'Creando...'}
                                </>
                            ) : isEditing ? (
                                'Actualizar'
                            ) : (
                                'Crear'
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}

/** Ficha de la aplicación: antivirus, criticidad, tipo, ciclo de vida, stack, infraestructura, repositorio y despliegue. */
function FichaAplicacion({
    opciones,
    data,
    errors,
    setCampo,
}: {
    opciones: OpcionesAplicacion;
    data: Valores;
    errors: Partial<Record<keyof Valores, string>>;
    setCampo: (campo: keyof Valores, valor: string | boolean) => void;
}) {
    const lista = (campo: keyof Valores, label: string, valores: Record<string, string>) => (
        <Campo id={campo} label={label} error={errors[campo]}>
            <Select
                value={(data[campo] as string) || SIN_VALOR}
                onValueChange={(v) => setCampo(campo, v === SIN_VALOR ? '' : v)}
            >
                <SelectTrigger id={campo} className="w-full">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value={SIN_VALOR}>Sin especificar</SelectItem>
                    {Object.entries(valores).map(([valor, etiqueta]) => (
                        <SelectItem key={valor} value={valor}>
                            {etiqueta}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </Campo>
    );

    const texto = (campo: keyof Valores, label: string, placeholder: string) => (
        <Campo id={campo} label={label} error={errors[campo]}>
            <Input
                id={campo}
                value={data[campo] as string}
                onChange={(e) => setCampo(campo, e.target.value)}
                placeholder={placeholder}
                maxLength={150}
            />
        </Campo>
    );

    return (
        <div className="space-y-4 rounded-md border p-4">
            <div>
                <p className="text-sm font-semibold">Ficha de la aplicación</p>
                <p className="text-xs text-muted-foreground">Todo es opcional; complétalo en las aplicaciones del negocio.</p>
            </div>

            <div className="flex items-center justify-between rounded-md bg-muted/40 p-3">
                <div>
                    <Label htmlFor="es_antivirus">Es un antivirus</Label>
                    <p className="text-xs text-muted-foreground">
                        Aparecerá en el campo Antivirus de los equipos, no entre sus aplicaciones
                    </p>
                </div>
                <Switch id="es_antivirus" checked={data.es_antivirus} onCheckedChange={(v) => setCampo('es_antivirus', v)} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                {lista('criticidad', 'Criticidad para el negocio', opciones.criticidades)}
                {lista('tipo_aplicacion', 'Tipo de aplicación', opciones.tipos)}
                {lista('ciclo_vida', 'Estado del ciclo de vida', opciones.ciclosVida)}
                {lista('infraestructura', 'Infraestructura / entorno', opciones.infraestructuras)}
                {lista('mecanismo_despliegue', 'Mecanismo de despliegue', opciones.despliegues)}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                {texto('stack_front', 'Stack front', 'Ej: React 19')}
                {texto('stack_back', 'Stack back', 'Ej: Laravel 13')}
                {texto('stack_db', 'Base de datos', 'Ej: PostgreSQL 16')}
            </div>

            <Campo id="repositorio_url" label="Repositorio de código" error={errors.repositorio_url}>
                <Input
                    id="repositorio_url"
                    type="url"
                    value={data.repositorio_url}
                    onChange={(e) => setCampo('repositorio_url', e.target.value)}
                    placeholder="https://gitlab.com/equipo/proyecto"
                    maxLength={255}
                />
            </Campo>
        </div>
    );
}

function Campo({
    id,
    label,
    error,
    requerido,
    children,
}: {
    id: string;
    label: string;
    error?: string;
    requerido?: boolean;
    children: React.ReactNode;
}) {
    return (
        <div className="space-y-2">
            <Label htmlFor={id} className={requerido ? 'required' : ''}>
                {label}
            </Label>
            {children}
            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    );
}
