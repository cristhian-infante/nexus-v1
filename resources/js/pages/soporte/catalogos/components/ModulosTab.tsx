// resources/js/pages/soporte/catalogos/components/ModulosTab.tsx
import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Database } from 'lucide-react';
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
import type { Modulo } from '../types';
import {
    AccionesFila,
    CabeceraSeccion,
    Campo,
    ContadorTickets,
    InterruptorEstado,
    visitaFormulario,
} from './comunes';

export function ModulosTab({ modulos }: { modulos: Modulo[] }) {
    const [editando, setEditando] = useState<Modulo | null>(null);
    const [abierto, setAbierto] = useState(false);

    const abrir = (modulo: Modulo | null) => {
        setEditando(modulo);
        setAbierto(true);
    };

    return (
        <>
            <CabeceraSeccion
                titulo="Módulos de SIGA"
                ayuda="Se ofrecen al reportar un problema de SIGA. La misma lista usarán las solicitudes de accesos."
                onNuevo={() => abrir(null)}
                textoNuevo="Nuevo módulo"
            />
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Módulo</TableHead>
                        <TableHead className="text-center">Tickets</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead className="w-24" />
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {modulos.map((m) => (
                        <TableRow
                            key={m.id}
                            className={cn(!m.estado && 'opacity-60')}
                        >
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Database className="size-4" />
                                    </span>
                                    <span className="font-medium">
                                        {m.nombre}
                                    </span>
                                </div>
                            </TableCell>
                            <TableCell className="text-center">
                                <ContadorTickets cantidad={m.tickets_count} />
                            </TableCell>
                            <TableCell>
                                <InterruptorEstado
                                    activo={m.estado}
                                    ruta={catalogos.modulos.cambiarEstado(m.id)}
                                    nombre={m.nombre}
                                />
                            </TableCell>
                            <TableCell>
                                <AccionesFila
                                    onEditar={() => abrir(m)}
                                    rutaEliminar={catalogos.modulos.destroy(
                                        m.id,
                                    )}
                                    nombre={m.nombre}
                                    ticketsCount={m.tickets_count}
                                />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            <ModuloDialog
                key={`${editando?.id ?? 'nuevo'}-${abierto}`}
                abierto={abierto}
                onCambiar={setAbierto}
                modulo={editando}
            />
        </>
    );
}

function ModuloDialog({
    abierto,
    onCambiar,
    modulo,
}: {
    abierto: boolean;
    onCambiar: (abierto: boolean) => void;
    modulo: Modulo | null;
}) {
    const { data, setData, post, put, processing, errors } = useForm({
        nombre: modulo?.nombre ?? '',
        estado: modulo?.estado ?? true,
    });

    const guardar = (e: React.FormEvent) => {
        e.preventDefault();
        const opciones = visitaFormulario(() => onCambiar(false));
        if (modulo) {
            put(catalogos.modulos.update.url(modulo.id), opciones);
        } else {
            post(catalogos.modulos.store.url(), opciones);
        }
    };

    return (
        <Dialog open={abierto} onOpenChange={onCambiar}>
            <DialogContent className="sm:max-w-md">
                <form onSubmit={guardar} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle>
                            {modulo ? 'Editar módulo' : 'Nuevo módulo de SIGA'}
                        </DialogTitle>
                        <DialogDescription>
                            Ej.: Almacén & Inventarios.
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
                    <label className="flex items-center justify-between rounded-lg border p-3">
                        <span className="text-sm font-medium">Activo</span>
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
                            {modulo ? 'Guardar cambios' : 'Crear módulo'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
