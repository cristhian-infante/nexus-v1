// resources/js/pages/soporte/solicitudes/Areas.tsx
import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useState } from 'react';
import {
    ArrowLeft,
    ArrowRight,
    Check,
    ChevronsUpDown,
    Pencil,
    Plus,
    RefreshCw,
    Trash2,
    TriangleAlert,
} from 'lucide-react';
import { dashboard } from '@/routes';
import solicitudes from '@/routes/soporte/solicitudes';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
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
import { useConfirmStore } from '@/stores/useConfirmStore';
import { cn } from '@/lib/utils';
import { AvatarPersona } from '../tickets/components/badges';
import type { AreaConfig } from './types';

type Usuario = { id: number; name: string; email: string };

// El Select moderno no admite valor vacío: "Ninguna" usa este valor
const SIN_PADRE = 'ninguna';

/** Selector de persona con búsqueda (hay cientos de usuarios). */
function ElegirUsuario({
    usuarios,
    valor,
    onCambiar,
    placeholder,
}: {
    usuarios: Usuario[];
    valor: number | null;
    onCambiar: (id: number | null) => void;
    placeholder: string;
}) {
    const [abierto, setAbierto] = useState(false);
    const elegido = usuarios.find((u) => u.id === valor);

    return (
        <Popover open={abierto} onOpenChange={setAbierto}>
            <PopoverTrigger asChild>
                <Button
                    type="button"
                    variant="outline"
                    className="w-full justify-between font-normal"
                >
                    <span
                        className={cn(
                            'truncate',
                            !elegido && 'text-muted-foreground',
                        )}
                    >
                        {elegido?.name ?? placeholder}
                    </span>
                    <ChevronsUpDown className="size-4 shrink-0 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent
                className="w-[var(--radix-popover-trigger-width)] p-0"
                align="start"
            >
                <Command>
                    <CommandInput placeholder="Buscar por nombre o correo…" />
                    <CommandList>
                        <CommandEmpty>Nadie coincide.</CommandEmpty>
                        <CommandGroup>
                            <CommandItem
                                value="__ninguno"
                                onSelect={() => {
                                    onCambiar(null);
                                    setAbierto(false);
                                }}
                            >
                                <span className="text-muted-foreground">
                                    Sin asignar
                                </span>
                            </CommandItem>
                            {usuarios.map((u) => (
                                <CommandItem
                                    key={u.id}
                                    value={`${u.name} ${u.email}`}
                                    onSelect={() => {
                                        onCambiar(u.id);
                                        setAbierto(false);
                                    }}
                                >
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm">
                                            {u.name}
                                        </p>
                                        <p className="truncate text-xs text-muted-foreground">
                                            {u.email}
                                        </p>
                                    </div>
                                    {u.id === valor && (
                                        <Check className="size-4 text-primary" />
                                    )}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}

function AreaDialog({
    area,
    areas,
    usuarios,
    onCerrar,
}: {
    area: AreaConfig | null;
    areas: AreaConfig[];
    usuarios: Usuario[];
    onCerrar: () => void;
}) {
    const { data, setData, post, put, processing, errors } = useForm({
        nombre: area?.nombre ?? '',
        padre_id: area?.padre_id ?? (null as number | null),
        jefe_id: area?.jefe_id ?? (null as number | null),
        gerente_id: area?.gerente_id ?? (null as number | null),
        estado: area?.estado ?? true,
    });

    const guardar = (e: React.FormEvent) => {
        e.preventDefault();
        const opciones = { preserveScroll: true, onSuccess: onCerrar };
        if (area) {
            put(solicitudes.areas.update.url(area.id), opciones);
        } else {
            post(solicitudes.areas.store.url(), opciones);
        }
    };

    return (
        <Dialog open onOpenChange={(abierto) => !abierto && onCerrar()}>
            <DialogContent className="sm:max-w-lg">
                <form onSubmit={guardar} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle>
                            {area ? 'Editar área' : 'Nueva área'}
                        </DialogTitle>
                        <DialogDescription>
                            Quién aprueba las solicitudes de la gente de esta
                            área.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="grid gap-1.5">
                        <Label htmlFor="nombre">Nombre</Label>
                        <Input
                            id="nombre"
                            value={data.nombre}
                            onChange={(e) => setData('nombre', e.target.value)}
                            maxLength={150}
                            autoFocus
                        />
                        <p className="text-xs text-muted-foreground">
                            Escríbelo como en el campo Departamento del AD: así
                            se sugiere solo al pedir.
                        </p>
                        <InputError message={errors.nombre} />
                    </div>

                    <div className="grid gap-1.5">
                        <Label>Jefe (primer nivel)</Label>
                        <ElegirUsuario
                            usuarios={usuarios}
                            valor={data.jefe_id}
                            onCambiar={(id) => setData('jefe_id', id)}
                            placeholder="Sin jefe: va directo al gerente"
                        />
                        <InputError message={errors.jefe_id} />
                    </div>

                    <div className="grid gap-1.5">
                        <Label>Gerente (segundo nivel)</Label>
                        <ElegirUsuario
                            usuarios={usuarios}
                            valor={data.gerente_id}
                            onCambiar={(id) => setData('gerente_id', id)}
                            placeholder="Elige al gerente"
                        />
                        {!data.gerente_id && (
                            <p className="text-xs text-amber-600">
                                Sin gerente el área no puede recibir
                                solicitudes.
                            </p>
                        )}
                        <InputError message={errors.gerente_id} />
                    </div>

                    <div className="grid gap-1.5">
                        <Label>Área padre (opcional, solo para ordenar)</Label>
                        <Select
                            value={
                                data.padre_id
                                    ? String(data.padre_id)
                                    : SIN_PADRE
                            }
                            onValueChange={(v) =>
                                setData(
                                    'padre_id',
                                    v === SIN_PADRE ? null : Number(v),
                                )
                            }
                        >
                            <SelectTrigger className="h-9 w-full">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value={SIN_PADRE}>
                                    Ninguna
                                </SelectItem>
                                {areas
                                    .filter((a) => a.id !== area?.id)
                                    .map((a) => (
                                        <SelectItem
                                            key={a.id}
                                            value={String(a.id)}
                                        >
                                            {a.nombre}
                                        </SelectItem>
                                    ))}
                            </SelectContent>
                        </Select>
                        <InputError message={errors.padre_id} />
                    </div>

                    <label className="flex items-center justify-between rounded-lg border p-3">
                        <span className="text-sm font-medium">Activa</span>
                        <Switch
                            checked={data.estado}
                            onCheckedChange={(v) => setData('estado', v)}
                        />
                    </label>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onCerrar}
                        >
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing && <Spinner />}
                            Guardar
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default function Areas({
    areas,
    usuarios,
}: {
    areas: AreaConfig[];
    usuarios: Usuario[];
}) {
    const [editando, setEditando] = useState<AreaConfig | 'nueva' | null>(null);
    const [sincronizando, setSincronizando] = useState(false);
    const confirmar = useConfirmStore((s) => s.confirm);
    const sinGerente = areas.filter((a) => a.estado && !a.gerente_id).length;

    const eliminar = (area: AreaConfig) =>
        confirmar({
            icon: 'error',
            title: `Eliminar ${area.nombre}`,
            message: 'Esta acción no se puede deshacer.',
            onConfirm: () =>
                router.delete(solicitudes.areas.destroy(area.id).url, {
                    preserveScroll: true,
                }),
        });

    return (
        <>
            <Head title="Áreas y aprobadores" />
            <div className="flex h-full flex-1 flex-col gap-5 overflow-x-auto rounded-xl p-4 md:p-6">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <div className="flex items-start gap-3">
                        <Button
                            variant="outline"
                            size="icon"
                            asChild
                            className="mt-1 shrink-0"
                        >
                            <Link
                                href={solicitudes.index()}
                                aria-label="Volver a solicitudes"
                            >
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                                Solicitudes
                            </p>
                            <h1 className="text-2xl font-bold tracking-tight">
                                Áreas y aprobadores
                            </h1>
                            <p className="text-sm text-muted-foreground">
                                Primero aprueba el jefe y luego el gerente. Si
                                el área no tiene jefe, va directo al gerente.
                                Las áreas se crean solas con el departamento del
                                AD de cada usuario.
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            disabled={sincronizando}
                            onClick={() =>
                                router.post(
                                    solicitudes.areas.sincronizarAd().url,
                                    {},
                                    {
                                        preserveScroll: true,
                                        onStart: () => setSincronizando(true),
                                        onFinish: () => setSincronizando(false),
                                    },
                                )
                            }
                            title="Crea las áreas que faltan con los departamentos del AD de los usuarios"
                        >
                            {sincronizando ? (
                                <Spinner className="mr-1.5" />
                            ) : (
                                <RefreshCw className="mr-1.5 h-4 w-4" />
                            )}
                            Traer del AD
                        </Button>
                        <Button
                            onClick={() => setEditando('nueva')}
                            className="shadow-sm"
                        >
                            <Plus className="mr-1.5 h-4 w-4" /> Nueva área
                        </Button>
                    </div>
                </div>

                {sinGerente > 0 && (
                    <div className="flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-300">
                        <TriangleAlert className="size-4 shrink-0" />
                        {sinGerente === 1
                            ? '1 área activa no tiene gerente'
                            : `${sinGerente} áreas activas no tienen gerente`}
                        : no pueden recibir solicitudes.
                    </div>
                )}

                <div className="overflow-hidden rounded-xl border bg-card shadow-xs">
                    {areas.length === 0 ? (
                        <p className="px-4 py-12 text-center text-sm text-muted-foreground">
                            Aún no hay áreas. Crea la primera para que la gente
                            pueda pedir solicitudes.
                        </p>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Área</TableHead>
                                    <TableHead>
                                        Recorrido de aprobación
                                    </TableHead>
                                    <TableHead className="text-center">
                                        Solicitudes
                                    </TableHead>
                                    <TableHead className="w-24" />
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {areas.map((a) => (
                                    <TableRow
                                        key={a.id}
                                        className={cn(
                                            !a.estado && 'opacity-60',
                                        )}
                                    >
                                        <TableCell>
                                            <p className="font-medium">
                                                {a.nombre}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {a.padre
                                                    ? `Dentro de ${a.padre}`
                                                    : !a.estado
                                                      ? 'Inactiva'
                                                      : ''}
                                            </p>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-wrap items-center gap-2">
                                                {a.jefe &&
                                                    a.jefe_id !==
                                                        a.gerente_id && (
                                                        <>
                                                            <span className="inline-flex items-center gap-1.5 text-sm">
                                                                <AvatarPersona
                                                                    nombre={
                                                                        a.jefe
                                                                    }
                                                                    className="size-6"
                                                                />{' '}
                                                                {a.jefe}
                                                            </span>
                                                            <ArrowRight className="size-3.5 text-muted-foreground" />
                                                        </>
                                                    )}
                                                {a.gerente ? (
                                                    <span className="inline-flex items-center gap-1.5 text-sm">
                                                        <AvatarPersona
                                                            nombre={a.gerente}
                                                            className="size-6"
                                                        />{' '}
                                                        {a.gerente}
                                                    </span>
                                                ) : (
                                                    <span className="text-xs font-medium text-amber-600">
                                                        Sin gerente
                                                    </span>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center text-sm tabular-nums">
                                            {a.solicitudes_count}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex justify-end gap-1">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="size-8"
                                                    onClick={() =>
                                                        setEditando(a)
                                                    }
                                                    aria-label={`Editar ${a.nombre}`}
                                                >
                                                    <Pencil className="size-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="size-8 text-muted-foreground hover:text-red-600"
                                                    disabled={
                                                        a.solicitudes_count > 0
                                                    }
                                                    onClick={() => eliminar(a)}
                                                    aria-label={`Eliminar ${a.nombre}`}
                                                >
                                                    <Trash2 className="size-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </div>
            </div>

            {editando && (
                <AreaDialog
                    key={editando === 'nueva' ? 'nueva' : editando.id}
                    area={editando === 'nueva' ? null : editando}
                    areas={areas}
                    usuarios={usuarios}
                    onCerrar={() => setEditando(null)}
                />
            )}
        </>
    );
}

Areas.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Solicitudes', href: solicitudes.index() },
        { title: 'Áreas y aprobadores', href: solicitudes.areas.index() },
    ],
};
