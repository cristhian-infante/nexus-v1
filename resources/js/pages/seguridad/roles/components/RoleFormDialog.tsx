// resources/js/pages/seguridad/roles/components/RoleFormDialog.tsx

import { useEffect, useMemo, useState } from 'react';
import { router } from '@inertiajs/react';
import { Loader2, ShieldCheck, Search, Check, Minus, X } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import seguridad from '@/routes/seguridad';
import { Permission, PermissionAction, PermissionGroup, PermissionSubgroup, Role } from '../types';

interface RoleFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    permisosDisponibles: Permission[];
    role: Role | null;
    onSuccess?: () => void;
}

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function parsearPermiso(permiso: Permission): { modulo: string; submodulo: string; accion: string } | null {
    const partes = permiso.name.split('.');
    if (partes.length < 3) return null;
    const [modulo, submodulo, ...resto] = partes;
    return { modulo, submodulo, accion: resto.join('.') };
}

const LABELS_ACCION: Record<string, string> = {
    ver: 'Ver',
    crear: 'Crear',
    editar: 'Editar',
    eliminar: 'Eliminar',
    'ver-detalle': 'Ver detalle',
    'ver-papelera': 'Ver papelera',
    restaurar: 'Restaurar',
    'eliminar-definitivo': 'Eliminar definitivo',
    exportar: 'Exportar',
    importar: 'Importar',
    asignar: 'Asignar',
    aprobar: 'Aprobar',
};

function labelAccion(accion: string): string {
    return LABELS_ACCION[accion] ?? accion.charAt(0).toUpperCase() + accion.slice(1).replace(/-/g, ' ');
}

function labelModulo(key: string): string {
    return key
        .split(/[._-]/)
        .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
        .join(' ');
}

function construirArbol(permisos: Permission[]): PermissionGroup[] {
    const mapa = new Map<string, Map<string, PermissionAction[]>>();

    for (const permiso of permisos) {
        const parsed = parsearPermiso(permiso);
        if (!parsed) continue;
        const { modulo, submodulo, accion } = parsed;

        if (!mapa.has(modulo)) mapa.set(modulo, new Map());
        const subMap = mapa.get(modulo)!;

        if (!subMap.has(submodulo)) subMap.set(submodulo, []);
        subMap.get(submodulo)!.push({
            accion,
            label: labelAccion(accion),
            permiso,
        });
    }

    const ordenAcciones = ['ver', 'ver-detalle', 'crear', 'editar', 'eliminar', 'restaurar', 'eliminar-definitivo'];

    return Array.from(mapa.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([modulo, subMap]) => ({
            key: modulo,
            label: labelModulo(modulo),
            subgrupos: Array.from(subMap.entries())
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([submodulo, acciones]) => ({
                    key: `${modulo}.${submodulo}`,
                    label: labelModulo(submodulo),
                    acciones: acciones.sort(
                        (a, b) => ordenAcciones.indexOf(a.accion) - ordenAcciones.indexOf(b.accion),
                    ),
                })),
        }));
}

/* -------------------------------------------------------------------------- */
/* Componente principal                                                       */
/* -------------------------------------------------------------------------- */

export default function RoleFormDialog({
    open,
    onOpenChange,
    permisosDisponibles,
    role,
    onSuccess,
}: RoleFormDialogProps) {
    const esEdicion = !!role;

    const [name, setName] = useState('');
    const [seleccionados, setSeleccionados] = useState<Set<number>>(new Set());
    const [procesando, setProcesando] = useState(false);
    const [busqueda, setBusqueda] = useState('');
    const [errores, setErrores] = useState<Record<string, string>>({});

    useEffect(() => {
        if (!open) return;
        setName(role?.name ?? '');
        setSeleccionados(new Set(role?.permissions?.map((p) => p.id) ?? []));
        setBusqueda('');
        setErrores({});
        setProcesando(false);
    }, [open, role]);

    const arbol = useMemo(() => construirArbol(permisosDisponibles), [permisosDisponibles]);

    const arbolFiltrado = useMemo(() => {
        const q = busqueda.trim().toLowerCase();
        if (!q) return arbol;

        return arbol
            .map((grupo) => {
                const subgrupos = grupo.subgrupos
                    .map((sub) => {
                        const acciones = sub.acciones.filter(
                            (a) =>
                                a.permiso?.name.toLowerCase().includes(q) ||
                                a.label.toLowerCase().includes(q),
                        );
                        return { ...sub, acciones };
                    })
                    .filter((sub) => sub.acciones.length > 0);

                return { ...grupo, subgrupos };
            })
            .filter((grupo) => grupo.subgrupos.length > 0);
    }, [arbol, busqueda]);

    /* ------------------------------ handlers ------------------------------ */

    const togglePermiso = (id: number) => {
        setSeleccionados((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    const toggleSubgrupo = (sub: PermissionSubgroup, marcar: boolean) => {
        setSeleccionados((prev) => {
            const next = new Set(prev);
            for (const a of sub.acciones) {
                if (!a.permiso) continue;
                if (marcar) next.add(a.permiso.id);
                else next.delete(a.permiso.id);
            }
            return next;
        });
    };

    const toggleGrupo = (grupo: PermissionGroup, marcar: boolean) => {
        setSeleccionados((prev) => {
            const next = new Set(prev);
            for (const sub of grupo.subgrupos) {
                for (const a of sub.acciones) {
                    if (!a.permiso) continue;
                    if (marcar) next.add(a.permiso.id);
                    else next.delete(a.permiso.id);
                }
            }
            return next;
        });
    };

    const estadoSubgrupo = (sub: PermissionSubgroup) => {
        const ids = sub.acciones.map((a) => a.permiso?.id).filter((id): id is number => !!id);
        if (ids.length === 0) return 'vacio';
        const marcados = ids.filter((id) => seleccionados.has(id)).length;
        if (marcados === 0) return 'vacio';
        if (marcados === ids.length) return 'completo';
        return 'parcial';
    };

    const estadoGrupo = (grupo: PermissionGroup) => {
        const ids = grupo.subgrupos
            .flatMap((s) => s.acciones)
            .map((a) => a.permiso?.id)
            .filter((id): id is number => !!id);
        if (ids.length === 0) return 'vacio';
        const marcados = ids.filter((id) => seleccionados.has(id)).length;
        if (marcados === 0) return 'vacio';
        if (marcados === ids.length) return 'completo';
        return 'parcial';
    };

    const marcarTodos = () => setSeleccionados(new Set(permisosDisponibles.map((p) => p.id)));
    const desmarcarTodos = () => setSeleccionados(new Set());

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setProcesando(true);
        setErrores({});

        const payload = {
            name: name.trim(),
            permissions: Array.from(seleccionados),
        };

        const opciones = {
            preserveScroll: true,
            onSuccess: () => {
                onOpenChange(false);
                onSuccess?.();
            },
            onError: (errors: Record<string, string>) => {
                setErrores(errors);
                setProcesando(false);
            },
            onFinish: () => setProcesando(false),
        };

        if (esEdicion && role) {
            router.put(seguridad.roles.update(role.id).url, payload, opciones);
        } else {
            router.post(seguridad.roles.store().url, payload, opciones);
        }
    };

    const totalSeleccionados = seleccionados.size;
    const totalDisponibles = permisosDisponibles.length;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className={cn(
                    // ✅ Mobile: pantalla completa
                    'p-0 gap-0 flex flex-col',
                    'w-full h-[100dvh] max-w-none max-h-[100dvh] rounded-none',
                    // ✅ Desktop: dialog clásico
                    'sm:h-auto sm:max-h-[90vh] sm:max-w-4xl sm:rounded-lg',
                )}
            >
                <form onSubmit={handleSubmit} className="flex flex-col h-full min-h-0">
                    {/* HEADER */}
                    <DialogHeader className="px-4 sm:px-6 pt-4 sm:pt-6 pb-3 sm:pb-4 border-b flex-shrink-0">
                        <DialogTitle className="flex items-center gap-2 text-base sm:text-lg pr-8">
                            <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                            {esEdicion ? 'Editar rol' : 'Nuevo rol'}
                        </DialogTitle>
                        <DialogDescription className="text-xs sm:text-sm">
                            {esEdicion
                                ? 'Modifica el nombre y los permisos asignados.'
                                : 'Crea un rol y selecciona los permisos.'}
                        </DialogDescription>
                    </DialogHeader>

                    {/* BODY (scrollable) */}
                    <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5 space-y-5">
                        {/* Nombre */}
                        <div className="space-y-2">
                            <Label htmlFor="role-name" className="text-sm">
                                Nombre del rol <span className="text-destructive">*</span>
                            </Label>
                            <Input
                                id="role-name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Ej. Administrador de inventario"
                                maxLength={255}
                                autoFocus
                                disabled={procesando}
                            />
                            {errores.name && (
                                <p className="text-sm text-destructive">{errores.name}</p>
                            )}
                        </div>

                        {/* Permisos */}
                        <div className="space-y-3">
                            {/* Header de permisos: contador + acciones */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                    <Label className="text-sm">Permisos</Label>
                                    <Badge
                                        variant={totalSeleccionados > 0 ? 'default' : 'outline'}
                                        className="font-normal"
                                    >
                                        {totalSeleccionados} / {totalDisponibles}
                                    </Badge>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={marcarTodos}
                                        disabled={procesando}
                                        className="h-8 text-xs"
                                    >
                                        Marcar todos
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={desmarcarTodos}
                                        disabled={procesando}
                                        className="h-8 text-xs"
                                    >
                                        Limpiar
                                    </Button>
                                </div>
                            </div>

                            {/* Buscador */}
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    value={busqueda}
                                    onChange={(e) => setBusqueda(e.target.value)}
                                    placeholder="Buscar permiso..."
                                    className="pl-9"
                                    disabled={procesando}
                                />
                            </div>

                            {/* Lista de permisos (NO ScrollArea — el padre ya hace scroll) */}
                            <div className="rounded-md border">
                                <div className="p-3 space-y-4">
                                    {arbolFiltrado.length === 0 ? (
                                        <p className="text-sm text-muted-foreground text-center py-8">
                                            No se encontraron permisos.
                                        </p>
                                    ) : (
                                        arbolFiltrado.map((grupo) => {
                                            const estadoG = estadoGrupo(grupo);
                                            return (
                                                <div key={grupo.key} className="rounded-lg border bg-card">
                                                    {/* Header del módulo */}
                                                    <div className="flex items-center justify-between gap-2 px-3 py-2 border-b bg-muted/40 rounded-t-lg">
                                                        <div className="flex items-center gap-2 min-w-0">
                                                            <Checkbox
                                                                checked={
                                                                    estadoG === 'completo'
                                                                        ? true
                                                                        : estadoG === 'parcial'
                                                                            ? 'indeterminate'
                                                                            : false
                                                                }
                                                                onCheckedChange={(v) => toggleGrupo(grupo, v === true)}
                                                                disabled={procesando}
                                                            />
                                                            <span className="text-sm font-semibold truncate">
                                                                {grupo.label}
                                                            </span>
                                                        </div>
                                                        <span className="text-xs text-muted-foreground shrink-0">
                                                            {grupo.subgrupos.length}
                                                        </span>
                                                    </div>

                                                    {/* Submódulos */}
                                                    <div className="divide-y">
                                                        {grupo.subgrupos.map((sub) => {
                                                            const estadoS = estadoSubgrupo(sub);
                                                            return (
                                                                <div key={sub.key} className="px-3 py-2.5">
                                                                    <div className="flex items-center gap-2 mb-2">
                                                                        <Checkbox
                                                                            checked={
                                                                                estadoS === 'completo'
                                                                                    ? true
                                                                                    : estadoS === 'parcial'
                                                                                        ? 'indeterminate'
                                                                                        : false
                                                                            }
                                                                            onCheckedChange={(v) => toggleSubgrupo(sub, v === true)}
                                                                            disabled={procesando}
                                                                        />
                                                                        <span className="text-sm font-medium">
                                                                            {sub.label}
                                                                        </span>
                                                                    </div>
                                                                    <div className="flex flex-wrap gap-1.5 pl-6">
                                                                        {sub.acciones.map((a) => {
                                                                            if (!a.permiso) return null;
                                                                            const activo = seleccionados.has(a.permiso.id);
                                                                            return (
                                                                                <button
                                                                                    key={a.permiso.id}
                                                                                    type="button"
                                                                                    onClick={() => togglePermiso(a.permiso!.id)}
                                                                                    disabled={procesando}
                                                                                    title={a.permiso.name}
                                                                                    className={cn(
                                                                                        'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors',
                                                                                        activo
                                                                                            ? 'bg-primary text-primary-foreground border-primary hover:bg-primary/90'
                                                                                            : 'bg-background text-muted-foreground border-border hover:bg-muted',
                                                                                    )}
                                                                                >
                                                                                    {activo ? (
                                                                                        <Check className="h-3 w-3" />
                                                                                    ) : (
                                                                                        <Minus className="h-3 w-3 opacity-40" />
                                                                                    )}
                                                                                    {a.label}
                                                                                </button>
                                                                            );
                                                                        })}
                                                                    </div>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            </div>

                            {errores.permissions && (
                                <p className="text-sm text-destructive">{errores.permissions}</p>
                            )}
                        </div>
                    </div>

                    {/* FOOTER (fijo abajo) */}
                    <div className="flex-shrink-0 px-4 sm:px-6 py-3 sm:py-4 border-t bg-background">
                        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => onOpenChange(false)}
                                disabled={procesando}
                                className="w-full sm:w-auto"
                            >
                                Cancelar
                            </Button>
                            <Button
                                type="submit"
                                disabled={procesando || name.trim().length === 0}
                                className="w-full sm:w-auto"
                            >
                                {procesando && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {esEdicion ? 'Guardar cambios' : 'Crear rol'}
                            </Button>
                        </div>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}