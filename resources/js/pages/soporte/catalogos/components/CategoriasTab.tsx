// resources/js/pages/soporte/catalogos/components/CategoriasTab.tsx
import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import catalogos from '@/routes/soporte/catalogos';
import { Badge } from '@/components/ui/badge';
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
import { ICONOS, IconoCategoriaCaja } from '../../tickets/components/badges';
import type { Categoria, OpcionesCatalogo } from '../types';
import {
    AccionesFila,
    CabeceraSeccion,
    Campo,
    ContadorTickets,
    InterruptorEstado,
    visitaFormulario,
} from './comunes';

const SIN_PREGUNTA = 'ninguna';

export function CategoriasTab({
    categorias,
    opciones,
}: {
    categorias: Categoria[];
    opciones: OpcionesCatalogo;
}) {
    const [editando, setEditando] = useState<Categoria | null>(null);
    const [abierto, setAbierto] = useState(false);

    const abrir = (categoria: Categoria | null) => {
        setEditando(categoria);
        setAbierto(true);
    };

    return (
        <>
            <CabeceraSeccion
                titulo="Categorías"
                ayuda="Lo que el usuario elige al reportar. El tipo decide el prefijo (TK- o SA-) y quién lo atiende."
                onNuevo={() => abrir(null)}
                textoNuevo="Nueva categoría"
            />
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Categoría</TableHead>
                        <TableHead>Tipo</TableHead>
                        <TableHead className="hidden md:table-cell">
                            Pregunta adicional
                        </TableHead>
                        <TableHead className="hidden md:table-cell">
                            Prioridad
                        </TableHead>
                        <TableHead className="text-center">Tickets</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead className="w-24" />
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {categorias.map((c) => (
                        <TableRow
                            key={c.id}
                            className={cn(!c.estado && 'opacity-60')}
                        >
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <IconoCategoriaCaja
                                        icono={c.icono}
                                        className="size-8"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium">
                                            {c.nombre}
                                        </p>
                                        {c.descripcion && (
                                            <p className="max-w-xs truncate text-xs text-muted-foreground">
                                                {c.descripcion}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell>
                                <Badge
                                    variant="outline"
                                    className="font-mono text-[11px]"
                                >
                                    {c.grupo === 'apps' ? 'SA' : 'TK'}
                                </Badge>{' '}
                                <span className="text-xs text-muted-foreground">
                                    {c.grupo_etiqueta}
                                </span>
                            </TableCell>
                            <TableCell className="hidden text-xs md:table-cell">
                                {c.pregunta_etiqueta ?? (
                                    <span className="text-muted-foreground">
                                        —
                                    </span>
                                )}
                            </TableCell>
                            <TableCell className="hidden text-xs md:table-cell">
                                {c.prioridad_etiqueta}
                            </TableCell>
                            <TableCell className="text-center">
                                <ContadorTickets cantidad={c.tickets_count} />
                            </TableCell>
                            <TableCell>
                                <InterruptorEstado
                                    activo={c.estado}
                                    ruta={catalogos.categorias.cambiarEstado(
                                        c.id,
                                    )}
                                    nombre={c.nombre}
                                />
                            </TableCell>
                            <TableCell>
                                <AccionesFila
                                    onEditar={() => abrir(c)}
                                    rutaEliminar={catalogos.categorias.destroy(
                                        c.id,
                                    )}
                                    nombre={c.nombre}
                                    ticketsCount={c.tickets_count}
                                />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            <CategoriaDialog
                key={`${editando?.id ?? 'nueva'}-${abierto}`}
                abierto={abierto}
                onCambiar={setAbierto}
                categoria={editando}
                opciones={opciones}
            />
        </>
    );
}

function CategoriaDialog({
    abierto,
    onCambiar,
    categoria,
    opciones,
}: {
    abierto: boolean;
    onCambiar: (abierto: boolean) => void;
    categoria: Categoria | null;
    opciones: OpcionesCatalogo;
}) {
    const { data, setData, post, put, processing, errors } = useForm({
        nombre: categoria?.nombre ?? '',
        descripcion: categoria?.descripcion ?? '',
        grupo: categoria?.grupo ?? 'soporte',
        pregunta: categoria?.pregunta ?? '',
        prioridad_defecto: categoria?.prioridad_defecto ?? 'media',
        icono: categoria?.icono ?? 'tag',
        orden: categoria?.orden ?? 50,
        estado: categoria?.estado ?? true,
    });

    const guardar = (e: React.FormEvent) => {
        e.preventDefault();
        const opcionesVisita = visitaFormulario(() => onCambiar(false));
        if (categoria) {
            put(catalogos.categorias.update.url(categoria.id), opcionesVisita);
        } else {
            post(catalogos.categorias.store.url(), opcionesVisita);
        }
    };

    return (
        <Dialog open={abierto} onOpenChange={onCambiar}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                <form onSubmit={guardar} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle>
                            {categoria ? 'Editar categoría' : 'Nueva categoría'}
                        </DialogTitle>
                        <DialogDescription>
                            Así la verá el usuario al reportar un problema.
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
                        ayuda="Una línea con ejemplos, para que el usuario la reconozca."
                    >
                        <Input
                            id="descripcion"
                            value={data.descripcion}
                            onChange={(e) =>
                                setData('descripcion', e.target.value)
                            }
                            maxLength={255}
                        />
                    </Campo>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Campo label="Tipo" error={errors.grupo}>
                            <Select
                                value={data.grupo}
                                onValueChange={(v) =>
                                    setData('grupo', v as 'soporte' | 'apps')
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {opciones.grupos.map((o) => (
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
                        <Campo
                            label="Prioridad por defecto"
                            error={errors.prioridad_defecto}
                        >
                            <Select
                                value={data.prioridad_defecto}
                                onValueChange={(v) =>
                                    setData('prioridad_defecto', v)
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {opciones.prioridades.map((o) => (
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
                        <Campo
                            label="Pregunta adicional"
                            error={errors.pregunta}
                            ayuda="Qué se pregunta de más al elegirla."
                        >
                            <Select
                                value={data.pregunta || SIN_PREGUNTA}
                                onValueChange={(v) =>
                                    setData(
                                        'pregunta',
                                        v === SIN_PREGUNTA
                                            ? ''
                                            : (v as
                                                  'modulo_siga' | 'aplicacion'),
                                    )
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value={SIN_PREGUNTA}>
                                        Ninguna
                                    </SelectItem>
                                    {opciones.preguntas.map((o) => (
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
                        <Campo
                            id="orden"
                            label="Orden"
                            error={errors.orden}
                            ayuda="Menor primero. «Otros» conviene al final (99)."
                        >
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

                    <Campo label="Ícono" error={errors.icono}>
                        <div className="grid grid-cols-8 gap-1.5">
                            {opciones.iconos.map((nombre) => {
                                const Icono = ICONOS[nombre];
                                return (
                                    <button
                                        key={nombre}
                                        type="button"
                                        onClick={() => setData('icono', nombre)}
                                        title={nombre}
                                        className={cn(
                                            'flex aspect-square items-center justify-center rounded-lg border transition',
                                            data.icono === nombre
                                                ? 'border-primary bg-primary text-primary-foreground'
                                                : 'hover:border-primary/40 hover:bg-muted',
                                        )}
                                    >
                                        {Icono && <Icono className="size-4" />}
                                    </button>
                                );
                            })}
                        </div>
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
                            {categoria ? 'Guardar cambios' : 'Crear categoría'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
