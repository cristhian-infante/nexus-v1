// resources/js/pages/soporte/catalogos/components/ZonasTab.tsx
import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { MapPin, Pencil, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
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
import type { SedeZona, ZonaCatalogo } from '../types';
import { Campo, visitaFormulario } from './comunes';

const SIN_ZONA = 'ninguna';

const visita = {
    preserveScroll: true,
    preserveState: true,
    onError: (errores: Record<string, string>) => {
        const mensaje = Object.values(errores)[0];
        if (mensaje) toast.error(mensaje);
    },
};

export function ZonasTab({
    zonas,
    sedes,
}: {
    zonas: ZonaCatalogo[];
    sedes: SedeZona[];
}) {
    const [editando, setEditando] = useState<ZonaCatalogo | null>(null);
    const [abierto, setAbierto] = useState(false);
    const confirmar = useConfirmStore((estado) => estado.confirm);
    const sinZona = sedes.filter((s) => !s.zona_id).length;

    const abrir = (zona: ZonaCatalogo | null) => {
        setEditando(zona);
        setAbierto(true);
    };

    const eliminar = (zona: ZonaCatalogo) =>
        confirmar({
            icon: 'warning',
            title: `Eliminar zona ${zona.nombre}`,
            message: `Sus ${zona.sedes_count} sedes quedarán sin zona: sus tickets solo irán a técnicos que cubren todas las zonas.`,
            onConfirm: () =>
                router.delete(catalogos.zonas.destroy(zona.id).url, visita),
        });

    return (
        <div className="grid gap-0 lg:grid-cols-[18rem_1fr]">
            {/* Zonas */}
            <div className="border-b lg:border-r lg:border-b-0">
                <div className="flex items-center justify-between border-b px-4 py-3">
                    <div>
                        <h2 className="text-sm font-semibold">Zonas</h2>
                        <p className="text-xs text-muted-foreground">
                            Los técnicos cubren zonas completas.
                        </p>
                    </div>
                    <Button
                        size="icon"
                        variant="outline"
                        className="size-8"
                        onClick={() => abrir(null)}
                        aria-label="Nueva zona"
                    >
                        <Plus className="size-4" />
                    </Button>
                </div>
                <ul className="divide-y">
                    {zonas.map((z) => (
                        <li
                            key={z.id}
                            className="group flex items-center gap-3 px-4 py-2.5"
                        >
                            <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <MapPin className="size-4" />
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium">
                                    {z.nombre}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {z.sedes_count === 1
                                        ? '1 sede'
                                        : `${z.sedes_count} sedes`}
                                </p>
                            </div>
                            <div className="flex opacity-0 transition group-hover:opacity-100">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="size-7"
                                    onClick={() => abrir(z)}
                                    aria-label={`Editar ${z.nombre}`}
                                >
                                    <Pencil className="size-3.5" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="size-7 hover:text-red-600"
                                    onClick={() => eliminar(z)}
                                    aria-label={`Eliminar ${z.nombre}`}
                                >
                                    <Trash2 className="size-3.5" />
                                </Button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Sedes */}
            <div>
                <div className="border-b px-4 py-3">
                    <h2 className="text-sm font-semibold">Sedes</h2>
                    <p className="text-xs text-muted-foreground">
                        La zona de la sede decide qué técnicos reciben sus
                        tickets.
                        {sinZona > 0 && (
                            <span className="font-medium text-amber-600">
                                {' '}
                                {sinZona} sin zona.
                            </span>
                        )}
                    </p>
                </div>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Sede</TableHead>
                            <TableHead className="w-56">Zona</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {sedes.map((sede) => (
                            <TableRow key={sede.id}>
                                <TableCell
                                    className={cn(
                                        'font-medium',
                                        !sede.zona_id &&
                                            'text-amber-700 dark:text-amber-400',
                                    )}
                                >
                                    {sede.nombre}
                                </TableCell>
                                <TableCell>
                                    <Select
                                        value={
                                            sede.zona_id
                                                ? String(sede.zona_id)
                                                : SIN_ZONA
                                        }
                                        onValueChange={(v) =>
                                            router.patch(
                                                catalogos.sedes.zona(sede.id)
                                                    .url,
                                                {
                                                    zona_id:
                                                        v === SIN_ZONA
                                                            ? null
                                                            : Number(v),
                                                },
                                                visita,
                                            )
                                        }
                                    >
                                        <SelectTrigger className="h-8 w-full">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value={SIN_ZONA}>
                                                Sin zona
                                            </SelectItem>
                                            {zonas.map((z) => (
                                                <SelectItem
                                                    key={z.id}
                                                    value={String(z.id)}
                                                >
                                                    {z.nombre}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <ZonaDialog
                key={`${editando?.id ?? 'nueva'}-${abierto}`}
                abierto={abierto}
                onCambiar={setAbierto}
                zona={editando}
            />
        </div>
    );
}

function ZonaDialog({
    abierto,
    onCambiar,
    zona,
}: {
    abierto: boolean;
    onCambiar: (abierto: boolean) => void;
    zona: ZonaCatalogo | null;
}) {
    const { data, setData, post, put, processing, errors } = useForm({
        nombre: zona?.nombre ?? '',
    });

    const guardar = (e: React.FormEvent) => {
        e.preventDefault();
        const opciones = visitaFormulario(() => onCambiar(false));
        if (zona) {
            put(catalogos.zonas.update.url(zona.id), opciones);
        } else {
            post(catalogos.zonas.store.url(), opciones);
        }
    };

    return (
        <Dialog open={abierto} onOpenChange={onCambiar}>
            <DialogContent className="sm:max-w-sm">
                <form onSubmit={guardar} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle>
                            {zona ? 'Editar zona' : 'Nueva zona'}
                        </DialogTitle>
                        <DialogDescription>
                            Ej.: Norte, Centro, Sur.
                        </DialogDescription>
                    </DialogHeader>
                    <Campo id="nombre" label="Nombre" error={errors.nombre}>
                        <Input
                            id="nombre"
                            value={data.nombre}
                            onChange={(e) => setData('nombre', e.target.value)}
                            maxLength={50}
                            autoFocus
                        />
                    </Campo>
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
                            Guardar
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
