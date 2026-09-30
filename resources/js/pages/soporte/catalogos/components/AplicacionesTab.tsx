// resources/js/pages/soporte/catalogos/components/AplicacionesTab.tsx
import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Globe, MonitorSmartphone, Smartphone } from 'lucide-react';
import catalogos from '@/routes/soporte/catalogos';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { Switch } from '@/components/ui/switch';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { AvatarPersona } from '../../tickets/components/badges';
import type { Aplicacion, OpcionesCatalogo } from '../types';
import {
    AccionesFila,
    CabeceraSeccion,
    Campo,
    ContadorTickets,
    InterruptorEstado,
    visitaFormulario,
} from './comunes';

const SIN_RESPONSABLE = 'ninguno';

const ICONO_PLATAFORMA = {
    web: Globe,
    movil: Smartphone,
    ambas: MonitorSmartphone,
};

export function AplicacionesTab({
    aplicaciones,
    opciones,
}: {
    aplicaciones: Aplicacion[];
    opciones: OpcionesCatalogo;
}) {
    const [editando, setEditando] = useState<Aplicacion | null>(null);
    const [abierto, setAbierto] = useState(false);

    const abrir = (aplicacion: Aplicacion | null) => {
        setEditando(aplicacion);
        setAbierto(true);
    };

    const etiquetaPlataforma = (valor: string) =>
        opciones.plataformas.find((p) => p.value === valor)?.label ?? valor;

    return (
        <>
            <CabeceraSeccion
                titulo="Aplicaciones internas"
                ayuda="Apps web y móviles de la empresa. Sus tickets van directo al responsable."
                onNuevo={() => abrir(null)}
                textoNuevo="Nueva aplicación"
            />
            {aplicaciones.length === 0 ? (
                <p className="px-4 py-10 text-center text-sm text-muted-foreground">
                    Aún no hay aplicaciones. Agrega las apps que mantiene el
                    equipo de desarrollo.
                </p>
            ) : (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Aplicación</TableHead>
                            <TableHead className="hidden md:table-cell">
                                Plataforma
                            </TableHead>
                            <TableHead>Responsable</TableHead>
                            <TableHead className="text-center">
                                Tickets
                            </TableHead>
                            <TableHead>Estado</TableHead>
                            <TableHead className="w-24" />
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {aplicaciones.map((a) => {
                            const Icono =
                                ICONO_PLATAFORMA[a.plataforma] ?? Globe;
                            return (
                                <TableRow
                                    key={a.id}
                                    className={cn(!a.estado && 'opacity-60')}
                                >
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                <Icono className="size-4" />
                                            </span>
                                            <div className="min-w-0">
                                                <p className="font-medium">
                                                    {a.nombre}
                                                </p>
                                                {a.descripcion && (
                                                    <p className="max-w-xs truncate text-xs text-muted-foreground">
                                                        {a.descripcion}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="hidden text-xs md:table-cell">
                                        {etiquetaPlataforma(a.plataforma)}
                                    </TableCell>
                                    <TableCell>
                                        {a.responsable ? (
                                            <div className="flex items-center gap-2">
                                                <AvatarPersona
                                                    nombre={a.responsable}
                                                    tono="ti"
                                                    className="size-6"
                                                />
                                                <span className="text-sm">
                                                    {a.responsable}
                                                </span>
                                            </div>
                                        ) : (
                                            <span className="text-xs text-muted-foreground">
                                                Se reparte como los demás
                                            </span>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <ContadorTickets
                                            cantidad={a.tickets_count}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <InterruptorEstado
                                            activo={a.estado}
                                            ruta={catalogos.aplicaciones.cambiarEstado(
                                                a.id,
                                            )}
                                            nombre={a.nombre}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <AccionesFila
                                            onEditar={() => abrir(a)}
                                            rutaEliminar={catalogos.aplicaciones.destroy(
                                                a.id,
                                            )}
                                            nombre={a.nombre}
                                            ticketsCount={a.tickets_count}
                                        />
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            )}

            <AplicacionDialog
                key={`${editando?.id ?? 'nueva'}-${abierto}`}
                abierto={abierto}
                onCambiar={setAbierto}
                aplicacion={editando}
                opciones={opciones}
            />
        </>
    );
}

function AplicacionDialog({
    abierto,
    onCambiar,
    aplicacion,
    opciones,
}: {
    abierto: boolean;
    onCambiar: (abierto: boolean) => void;
    aplicacion: Aplicacion | null;
    opciones: OpcionesCatalogo;
}) {
    const { data, setData, transform, post, put, processing, errors } = useForm(
        {
            nombre: aplicacion?.nombre ?? '',
            descripcion: aplicacion?.descripcion ?? '',
            plataforma: aplicacion?.plataforma ?? 'web',
            responsable_id: aplicacion?.responsable_id
                ? String(aplicacion.responsable_id)
                : '',
            orden: aplicacion?.orden ?? 0,
            estado: aplicacion?.estado ?? true,
        },
    );

    // Sin responsable = null (el ticket se reparte como cualquier otro)
    transform((datos) => ({
        ...datos,
        responsable_id: datos.responsable_id || null,
    }));

    const guardar = (e: React.FormEvent) => {
        e.preventDefault();
        const opcionesVisita = visitaFormulario(() => onCambiar(false));
        if (aplicacion) {
            put(
                catalogos.aplicaciones.update.url(aplicacion.id),
                opcionesVisita,
            );
        } else {
            post(catalogos.aplicaciones.store.url(), opcionesVisita);
        }
    };

    return (
        <Dialog open={abierto} onOpenChange={onCambiar}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                <form onSubmit={guardar} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle>
                            {aplicacion
                                ? 'Editar aplicación'
                                : 'Nueva aplicación'}
                        </DialogTitle>
                        <DialogDescription>
                            El usuario la elegirá al reportar una falla en una
                            app de la empresa.
                        </DialogDescription>
                    </DialogHeader>

                    <Campo id="nombre" label="Nombre" error={errors.nombre}>
                        <Input
                            id="nombre"
                            value={data.nombre}
                            onChange={(e) => setData('nombre', e.target.value)}
                            maxLength={100}
                            autoFocus
                        />
                    </Campo>
                    <Campo
                        id="descripcion"
                        label="Descripción"
                        error={errors.descripcion}
                        ayuda="Una línea que ayude a reconocerla."
                    >
                        <Input
                            id="descripcion"
                            value={data.descripcion}
                            onChange={(e) =>
                                setData('descripcion', e.target.value)
                            }
                            maxLength={200}
                        />
                    </Campo>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Campo label="Plataforma" error={errors.plataforma}>
                            <Select
                                value={data.plataforma}
                                onValueChange={(v) =>
                                    setData(
                                        'plataforma',
                                        v as Aplicacion['plataforma'],
                                    )
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {opciones.plataformas.map((o) => (
                                        <SelectItem
                                            key={o.value}
                                            value={o.value}
                                        >
                                            {o.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Campo>
                        <Campo id="orden" label="Orden" error={errors.orden}>
                            <Input
                                id="orden"
                                type="number"
                                min={0}
                                max={999}
                                value={data.orden}
                                onChange={(e) =>
                                    setData('orden', Number(e.target.value))
                                }
                            />
                        </Campo>
                    </div>

                    <Campo
                        label="Responsable"
                        error={errors.responsable_id}
                        ayuda="Recibe directo los tickets de esta app. Vacío: se reparte como los demás."
                    >
                        <Select
                            value={data.responsable_id || SIN_RESPONSABLE}
                            onValueChange={(v) =>
                                setData(
                                    'responsable_id',
                                    v === SIN_RESPONSABLE ? '' : v,
                                )
                            }
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value={SIN_RESPONSABLE}>
                                    Sin responsable
                                </SelectItem>
                                {opciones.responsables.map((o) => (
                                    <SelectItem key={o.value} value={o.value}>
                                        {o.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Campo>

                    <label className="flex items-center justify-between rounded-lg border p-3">
                        <span>
                            <span className="block text-sm font-medium">
                                Activa
                            </span>
                            <span className="block text-xs text-muted-foreground">
                                Inactiva deja de ofrecerse, sin tocar sus
                                tickets.
                            </span>
                        </span>
                        <Switch
                            checked={data.estado}
                            onCheckedChange={(v) => setData('estado', v)}
                        />
                    </label>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onCambiar(false)}
                        >
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing && <Spinner />}
                            {aplicacion
                                ? 'Guardar cambios'
                                : 'Crear aplicación'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
