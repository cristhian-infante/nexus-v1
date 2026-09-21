// resources/js/pages/inventario/fabricantes/components/FabricanteFormDialog.tsx
import { useEffect, useState } from 'react';
import { useForm, usePage } from '@inertiajs/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { X, Search } from 'lucide-react';
import inventario from '@/routes/inventario';
import { Fabricante } from '../types/types';

interface FabricanteFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    fabricante?: Fabricante | null;
    onSuccess?: () => void;
}

export default function FabricanteFormDialog({
    open,
    onOpenChange,
    fabricante = null,
    onSuccess,
}: FabricanteFormDialogProps) {
    const isEditing = !!fabricante;
    const { tipoActivos } = usePage().props as { tipoActivos?: any[] };
    const [searchTerm, setSearchTerm] = useState('');

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        nombre: fabricante?.nombre || '',
        is_active: fabricante?.estado ?? true,
        tipo_activos: fabricante?.tipo_activos?.map(t => t.id) || [],
    });

    useEffect(() => {
        if (open) {
            if (fabricante) {
                setData({
                    nombre: fabricante.nombre,
                    is_active: fabricante.estado,
                    tipo_activos: fabricante.tipo_activos?.map(t => t.id) || [],
                });
            } else {
                reset();
            }
            clearErrors();
            setSearchTerm('');
        }
    }, [open, fabricante]);

    const generateSlug = (nombre: string) => {
        return nombre
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_-]+/g, '-')
            .replace(/^-+|-+$/g, '');
    };

    const handleNombreChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const nombre = e.target.value;
        setData('nombre', nombre);
    };

    const toggleTipoActivo = (id: number) => {
        const current = data.tipo_activos || [];
        const newSelected = current.includes(id)
            ? current.filter(item => item !== id)
            : [...current, id];
        setData('tipo_activos', newSelected);
    };

    const filteredTipos = tipoActivos?.filter(tipo =>
        tipo.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tipo.slug.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (isEditing) {

            put(inventario.fabricantes.update.url(fabricante.id), {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    onOpenChange(false);
                    onSuccess?.();
                },
                onError: (errors) => {
                    console.error(errors);
                },
            });
        } else {
            post(inventario.fabricantes.store.url(), {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    onOpenChange(false);
                    onSuccess?.();
                },
                onError: (errors) => {
                    console.error(errors);
                },
            });
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] p-0">
                {/* Header fijo */}
                <div className="px-6 pt-6 pb-4 border-b">
                    <DialogHeader>
                        <DialogTitle>
                            {isEditing ? 'Editar Fabricante' : 'Nuevo Fabricante'}
                        </DialogTitle>
                        <DialogDescription>
                            {isEditing
                                ? 'Actualiza la información del fabricante'
                                : 'Ingresa los datos del nuevo fabricante'}
                        </DialogDescription>
                    </DialogHeader>
                </div>

                {/* Formulario con scroll */}
                <form onSubmit={handleSubmit} className="px-6 py-4 overflow-y-auto flex-1" style={{ maxHeight: 'calc(90vh - 180px)' }}>
                    <div className="space-y-4">
                        {/* Campo Nombre */}
                        <div className="space-y-2">
                            <Label htmlFor="nombre" className="required text-sm font-medium">
                                Nombre
                            </Label>
                            <Input
                                id="nombre"
                                value={data.nombre}
                                onChange={handleNombreChange}
                                placeholder="Ej: Samsung, Apple, HP..."
                                className={errors.nombre ? 'border-red-500' : ''}
                                required
                                autoFocus
                            />
                            {errors.nombre && (
                                <p className="text-sm text-red-500">{errors.nombre}</p>
                            )}
                        </div>

                        {/* Selección de Tipos de Activos */}
                        <div className="space-y-2">
                            <Label className="text-sm font-medium">Tipos de Activos Asociados</Label>

                            {/* Input de búsqueda */}
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Buscar tipos de activos..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full rounded-md border border-input bg-background pl-9 pr-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                    disabled={processing}
                                />
                            </div>

                            {/* Checkboxes con altura fija */}
                            <div className="border rounded-md p-3 h-40 overflow-y-auto">
                                {tipoActivos?.length === 0 ? (
                                    <p className="text-sm text-muted-foreground text-center py-4">
                                        No hay tipos de activos disponibles
                                    </p>
                                ) : filteredTipos.length === 0 ? (
                                    <p className="text-sm text-muted-foreground text-center py-4">
                                        No se encontraron resultados
                                    </p>
                                ) : (
                                    <div className="grid grid-cols-2 gap-1">
                                        {filteredTipos.map((tipo) => (
                                            <div key={tipo.id} className="flex items-center space-x-2 p-1 hover:bg-muted/50 rounded">
                                                <Checkbox
                                                    id={`tipo-${tipo.id}`}
                                                    checked={data.tipo_activos?.includes(tipo.id) || false}
                                                    onCheckedChange={() => toggleTipoActivo(tipo.id)}
                                                    disabled={processing}
                                                />
                                                <Label
                                                    htmlFor={`tipo-${tipo.id}`}
                                                    className="text-sm font-normal cursor-pointer select-none"
                                                >
                                                    {tipo.nombre}
                                                </Label>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Badges de seleccionados */}
                            {data.tipo_activos && data.tipo_activos.length > 0 && (
                                <div className="flex flex-wrap gap-1 mt-2">
                                    {data.tipo_activos.map(id => {
                                        const tipo = tipoActivos?.find(t => t.id === id);
                                        return tipo ? (
                                            <Badge key={id} variant="secondary" className="flex items-center gap-1 text-xs">
                                                {tipo.nombre}
                                                {!processing && (
                                                    <button
                                                        type="button"
                                                        onClick={() => toggleTipoActivo(id)}
                                                        className="ml-1 hover:text-destructive"
                                                    >
                                                        <X className="h-3 w-3" />
                                                    </button>
                                                )}
                                            </Badge>
                                        ) : null;
                                    })}
                                </div>
                            )}

                            {errors.tipo_activos && (
                                <p className="text-sm text-red-500">{errors.tipo_activos}</p>
                            )}

                            <p className="text-xs text-muted-foreground">
                                Selecciona los tipos de activos que este fabricante puede producir
                            </p>
                        </div>


                    </div>
                </form>

                {/* Footer fijo con botones */}
                <div className="px-6 py-4 border-t bg-background">
                    <div className="flex justify-end gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={processing}
                        >
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={processing} onClick={handleSubmit}>
                            {processing ? (
                                <>
                                    <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                    {isEditing ? 'Actualizando...' : 'Creando...'}
                                </>
                            ) : (
                                isEditing ? 'Actualizar' : 'Crear'
                            )}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}