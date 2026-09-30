// resources/js/pages/soporte/catalogos/components/TecnicosTab.tsx
import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import { AlertTriangle, Pencil } from 'lucide-react';
import catalogos from '@/routes/soporte/catalogos';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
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
import type { Categoria, TecnicoCobertura, ZonaCatalogo } from '../types';
import { visitaFormulario } from './comunes';

type Props = {
    tecnicos: TecnicoCobertura[];
    zonas: ZonaCatalogo[];
    categorias: Categoria[];
};

export function TecnicosTab({ tecnicos, zonas, categorias }: Props) {
    const [editando, setEditando] = useState<TecnicoCobertura | null>(null);
    const nombreZona = (id: number) => zonas.find((z) => z.id === id)?.nombre;
    const nombreCategoria = (id: number) =>
        categorias.find((c) => c.id === id)?.nombre;

    return (
        <>
            <div className="border-b px-4 py-3">
                <h2 className="text-sm font-semibold">Técnicos y cobertura</h2>
                <p className="text-xs text-muted-foreground">
                    Un ticket nuevo va al técnico disponible que cubre la zona
                    de la sede y la categoría, el de menos tickets en atención.
                    Si nadie coincide, queda sin asignar para que lo reparta el
                    Jefe.
                </p>
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Técnico</TableHead>
                        <TableHead>Zonas</TableHead>
                        <TableHead className="hidden lg:table-cell">
                            Categorías
                        </TableHead>
                        <TableHead className="text-center">
                            En atención
                        </TableHead>
                        <TableHead className="w-16" />
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {tecnicos.map((t) => (
                        <TableRow
                            key={t.id}
                            className={cn(!t.disponible && 'opacity-60')}
                        >
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <AvatarPersona nombre={t.name} tono="ti" />
                                    <div className="min-w-0">
                                        <p className="truncate font-medium">
                                            {t.name}
                                        </p>
                                        {!t.configurado ? (
                                            <p className="flex items-center gap-1 text-xs text-amber-600">
                                                <AlertTriangle className="size-3" />{' '}
                                                Sin cobertura: no recibe tickets
                                                automáticos
                                            </p>
                                        ) : !t.disponible ? (
                                            <p className="text-xs text-muted-foreground">
                                                No disponible
                                            </p>
                                        ) : (
                                            <p className="truncate text-xs text-muted-foreground">
                                                {t.email}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell>
                                {t.configurado && (
                                    <div className="flex flex-wrap gap-1">
                                        {t.zonas.length === 0 ? (
                                            <Badge variant="secondary">
                                                Todas
                                            </Badge>
                                        ) : (
                                            t.zonas.map((id) => (
                                                <Badge
                                                    key={id}
                                                    variant="outline"
                                                >
                                                    {nombreZona(id)}
                                                </Badge>
                                            ))
                                        )}
                                    </div>
                                )}
                            </TableCell>
                            <TableCell className="hidden lg:table-cell">
                                <p className="max-w-xs truncate text-xs text-muted-foreground">
                                    {t.categorias
                                        .map(nombreCategoria)
                                        .join(', ') || '—'}
                                </p>
                            </TableCell>
                            <TableCell className="text-center text-sm tabular-nums">
                                {t.carga}
                            </TableCell>
                            <TableCell>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="size-8"
                                    onClick={() => setEditando(t)}
                                    aria-label={`Editar cobertura de ${t.name}`}
                                >
                                    <Pencil className="size-4" />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            {editando && (
                <CoberturaDialog
                    key={editando.id}
                    tecnico={editando}
                    zonas={zonas}
                    categorias={categorias}
                    onCerrar={() => setEditando(null)}
                />
            )}
        </>
    );
}

function CoberturaDialog({
    tecnico,
    zonas,
    categorias,
    onCerrar,
}: {
    tecnico: TecnicoCobertura;
    zonas: ZonaCatalogo[];
    categorias: Categoria[];
    onCerrar: () => void;
}) {
    const { data, setData, put, processing } = useForm({
        disponible: tecnico.disponible,
        zonas: tecnico.zonas,
        categorias: tecnico.configurado ? tecnico.categorias : [],
    });

    const alternar = (campo: 'zonas' | 'categorias', id: number) =>
        setData(
            campo,
            data[campo].includes(id)
                ? data[campo].filter((x) => x !== id)
                : [...data[campo], id],
        );

    const guardar = (e: React.FormEvent) => {
        e.preventDefault();
        put(
            catalogos.tecnicos.cobertura.url(tecnico.id),
            visitaFormulario(onCerrar),
        );
    };

    const grupos = [
        {
            titulo: 'Soporte técnico (TK)',
            items: categorias.filter((c) => c.grupo === 'soporte'),
        },
        {
            titulo: 'SIGA y Apps (SA)',
            items: categorias.filter((c) => c.grupo === 'apps'),
        },
    ];

    return (
        <Dialog open onOpenChange={(abierto) => !abierto && onCerrar()}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                <form onSubmit={guardar} className="space-y-5">
                    <DialogHeader>
                        <DialogTitle>Cobertura de {tecnico.name}</DialogTitle>
                        <DialogDescription>
                            Qué tickets recibe automáticamente.
                        </DialogDescription>
                    </DialogHeader>

                    <label className="flex items-center justify-between rounded-lg border p-3">
                        <span>
                            <span className="block text-sm font-medium">
                                Disponible
                            </span>
                            <span className="block text-xs text-muted-foreground">
                                Apágalo en vacaciones o licencia: deja de
                                recibir tickets nuevos.
                            </span>
                        </span>
                        <Switch
                            checked={data.disponible}
                            onCheckedChange={(v) => setData('disponible', v)}
                        />
                    </label>

                    <div className="space-y-2">
                        <Label>Zonas que cubre</Label>
                        <p className="text-xs text-muted-foreground">
                            Sin ninguna marcada, cubre todas (útil para
                            desarrollo, que atiende SIGA en cualquier sede).
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {zonas.map((z) => (
                                <label
                                    key={z.id}
                                    className={cn(
                                        'flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition',
                                        data.zonas.includes(z.id)
                                            ? 'border-primary bg-primary/5'
                                            : 'hover:bg-muted/50',
                                    )}
                                >
                                    <Checkbox
                                        checked={data.zonas.includes(z.id)}
                                        onCheckedChange={() =>
                                            alternar('zonas', z.id)
                                        }
                                    />
                                    {z.nombre}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <Label>Categorías que atiende</Label>
                        {grupos.map((g) => (
                            <div key={g.titulo} className="space-y-1.5">
                                <p className="text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                                    {g.titulo}
                                </p>
                                <div className="grid gap-1.5 sm:grid-cols-2">
                                    {g.items.map((c) => (
                                        <label
                                            key={c.id}
                                            className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-sm hover:bg-muted/50"
                                        >
                                            <Checkbox
                                                checked={data.categorias.includes(
                                                    c.id,
                                                )}
                                                onCheckedChange={() =>
                                                    alternar('categorias', c.id)
                                                }
                                            />
                                            <span
                                                className={cn(
                                                    !c.estado &&
                                                        'text-muted-foreground line-through',
                                                )}
                                            >
                                                {c.nombre}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        ))}
                        {data.categorias.length === 0 && (
                            <p className="text-xs text-amber-600">
                                Sin categorías no recibirá tickets automáticos.
                            </p>
                        )}
                    </div>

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
                            Guardar cobertura
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
