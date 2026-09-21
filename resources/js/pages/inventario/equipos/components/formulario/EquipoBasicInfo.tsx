import { SearchableSelect } from '@/components/ui/searchable-select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useMemo, useEffect, useState } from 'react';
import { Info, Sparkles } from 'lucide-react';

interface EquipoBasicInfoProps {
    formData: any;
    setFormData: (data: any) => void;
    errors?: any;
    tipoActivos: any[];
    fabricantes: any[];
    modelos: any[];
    proveedores: any[];
    empresas: any[];
    sedes: any[];
    isEditMode?: boolean;
}

export function EquipoBasicInfo({
    formData,
    setFormData,
    errors,
    tipoActivos,
    fabricantes,
    modelos,
    proveedores,
    empresas,
    sedes,
    isEditMode = false
}: EquipoBasicInfoProps) {

    const estadoActual = formData.estado || 'DISPONIBLE';
    const isDisabled = estadoActual === 'BAJA' || estadoActual === 'INOPERATIVO';

    // 🔥 Para la etiqueta
    const [etiquetaGenerada, setEtiquetaGenerada] = useState('');
    const [ultimaEtiqueta, setUltimaEtiqueta] = useState('');
    const [isEtiquetaDisabled, setIsEtiquetaDisabled] = useState(false);

    // 🔥 DESACTIVAR LA GENERACIÓN AUTOMÁTICA EN MODO EDICIÓN
    useEffect(() => {
        if (isEditMode) {
            setEtiquetaGenerada(formData.etiqueta || '');
            setUltimaEtiqueta('');
            setIsEtiquetaDisabled(true);
            return;
        }

        if ((formData.empresa_id || formData.proveedor_id) && formData.tipo_activo_id) {
            const url = `/inventario/equipos/ultima-etiqueta?empresa_id=${formData.empresa_id || ''}&proveedor_id=${formData.proveedor_id || ''}&tipo_activo_id=${formData.tipo_activo_id}`;

            fetch(url)
                .then(res => res.json())
                .then(data => {
                    setEtiquetaGenerada(data.etiqueta || '');
                    setUltimaEtiqueta(data.ultima || '');
                    setIsEtiquetaDisabled(true);
                })
                .catch(() => {
                    setEtiquetaGenerada('');
                    setUltimaEtiqueta('');
                    setIsEtiquetaDisabled(false);
                });
        } else {
            setEtiquetaGenerada('');
            setUltimaEtiqueta('');
            setIsEtiquetaDisabled(false);
        }
    }, [isEditMode, formData.empresa_id, formData.proveedor_id, formData.tipo_activo_id, formData.etiqueta]);

    // 🔥 Actualizar el formData
    useEffect(() => {
        if (!isEditMode && etiquetaGenerada) {
            setFormData({ ...formData, etiqueta: etiquetaGenerada });
        }
    }, [etiquetaGenerada, isEditMode]);

    // Filtrar modelos por fabricante
    const modelosFiltrados = useMemo(() => {
        let filtered = [...modelos];

        if (formData.fabricante_id) {
            filtered = filtered.filter(modelo =>
                Number(modelo.fabricante_id) === Number(formData.fabricante_id)
            );
        }

        if (formData.tipo_activo_id) {
            filtered = filtered.filter(modelo =>
                Number(modelo.tipo_activo_id) === Number(formData.tipo_activo_id)
            );
        }

        return filtered;
    }, [modelos, formData.fabricante_id, formData.tipo_activo_id]);

    //filtrar tipo de activos por fabricante
    const tipoActivosFiltrados = useMemo(() => {
        if (!formData.fabricante_id) return [];

        const fabricanteSeleccionado = fabricantes.find(
            (f) => String(f.id) === String(formData.fabricante_id)
        );

        return fabricanteSeleccionado?.tipoActivos ?? fabricanteSeleccionado?.tipo_activos ?? [];
    }, [fabricantes, formData.fabricante_id]);

    // Resetear tipo de activo si no pertenece al fabricante
    useEffect(() => {
        if (!formData.fabricante_id) return;
        const tipoSeleccionado = tipoActivosFiltrados.find(
            (t: { id: any; }) => String(t.id) === String(formData.tipo_activo_id)
        );

        if (!tipoSeleccionado && formData.tipo_activo_id) {
            setFormData({ ...formData, tipo_activo_id: '' });
        }
    }, [tipoActivosFiltrados, formData.tipo_activo_id]);

    // Resetear modelo si no pertenece al fabricante
    useEffect(() => {
        const modeloSeleccionado = modelosFiltrados.find(
            m => String(m.id) === String(formData.modelo_id)
        );

        if (!modeloSeleccionado && formData.modelo_id) {
            setFormData({ ...formData, modelo_id: '' });
        }
    }, [modelosFiltrados, formData.modelo_id]);

    return (
        <Card>
            <CardHeader className="py-3">
                <CardTitle>Información Básica</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">

                {/* 🔥 PRIMERA FILA: Etiqueta | Fabricante | Tipo de Activo */}
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    {/* Campo Etiqueta con Tooltip */}
                    <div className="relative">
                        <div className="flex items-center gap-1.5 mb-1">
                            <Label htmlFor="etiqueta" className="text-xs">
                                Etiqueta (<span className="text-red-500">*</span>)
                            </Label>

                            {!isEditMode && (
                                <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                                    <Sparkles className="h-3 w-3 text-green-500" />
                                    <span>auto-generada</span>
                                </span>
                            )}
                        </div>

                        <div className="relative">
                            <Input
                                id="etiqueta"
                                value={etiquetaGenerada || formData.etiqueta || ''}
                                onChange={(e) => { return; }}
                                placeholder="La etiqueta se generará automáticamente"
                                className={cn(
                                    "h-8 text-sm font-mono bg-muted/50 pr-8",
                                    errors?.etiqueta && "border-red-500"
                                )}
                                disabled={true}
                                readOnly={true}
                            />

                            {/* 🔥 Tooltip con posición ajustada */}
                            <div className="absolute right-2 top-1/2 -translate-y-1/2 group/tooltip">
                                <Info className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-help transition-colors" />

                                {/* Tooltip que aparece hacia ARRIBA para no tapar los selects */}
                                <div className="absolute z-[9999] bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/tooltip:block min-w-[260px] max-w-sm">
                                    <div className="rounded-lg bg-popover border shadow-xl px-4 py-3 text-sm text-popover-foreground">
                                        <p className="font-medium text-xs mb-1.5">¿Cómo se genera la etiqueta?</p>
                                        <p className="text-xs text-muted-foreground">
                                            La etiqueta se genera automáticamente combinando:
                                        </p>
                                        <ul className="text-xs text-muted-foreground list-disc pl-4 space-y-0.5 mt-1.5">
                                            <li>Abreviatura de la <strong>Empresa</strong></li>
                                            <li>Abreviatura del <strong>Tipo de Activo</strong></li>
                                            <li>Número correlativo <strong>(0001, 0002...)</strong></li>
                                        </ul>
                                        <p className="text-xs text-muted-foreground mt-1.5">
                                            Ejemplo: <span className="font-mono font-medium text-foreground bg-muted px-1.5 py-0.5 rounded">OSFLAP0001</span>
                                        </p>
                                        <p className="text-xs text-amber-500 mt-1.5 flex items-center gap-1">
                                            <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-500" />
                                            Este campo no es editable
                                        </p>
                                        {/* Flecha apuntando hacia abajo */}
                                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-4 border-transparent border-t-popover" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 🔥 Mostrar la última y la siguiente SOLO en modo creación */}
                        {!isEditMode && ultimaEtiqueta && (
                            <p className="text-xs text-orange-500 mt-1 flex items-center gap-1">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-orange-400" />
                                Última: <span className="font-bold font-mono">{ultimaEtiqueta}</span>
                            </p>
                        )}
                        {!isEditMode && etiquetaGenerada && (
                            <p className="text-xs text-green-600 font-bold mt-1 flex items-center gap-1">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                                Siguiente: <span className="font-mono">{etiquetaGenerada}</span>
                            </p>
                        )}
                        {errors?.etiqueta && (
                            <p className="text-xs text-red-500 mt-0.5">{errors.etiqueta}</p>
                        )}
                    </div>

                    {/* Fabricante */}
                    <div>
                        <Label className="text-xs">Fabricante (<span className="text-red-500">*</span>)</Label>
                        <SearchableSelect
                            value={formData.fabricante_id || ''}
                            onValueChange={(value) => {
                                setFormData({
                                    ...formData,
                                    fabricante_id: value,
                                    modelo_id: ''
                                });
                            }}
                            options={fabricantes}
                            error={errors?.fabricante_id}
                            placeholder="Seleccionar fabricante..."
                            disabled={isDisabled}
                            className="h-8 text-sm"
                        />
                    </div>

                    {/* Tipo de Activo */}
                    <div>
                        <Label className="text-xs">Tipo de Activo (<span className="text-red-500">*</span>)</Label>
                        <SearchableSelect
                            value={formData.tipo_activo_id || ''}
                            onValueChange={(value) => {
                                setFormData({
                                    ...formData,
                                    tipo_activo_id: value,
                                    modelo_id: ''
                                });
                            }}
                            options={tipoActivosFiltrados}
                            error={errors?.tipo_activo_id}
                            required
                            placeholder={formData.fabricante_id ? "Seleccionar tipo..." : "Primero seleccione fabricante"}
                            disabled={isDisabled || !formData.fabricante_id}
                            emptyMessage={formData.fabricante_id ? "Este fabricante no tiene tipos asociados" : "Seleccione un fabricante primero"}
                            className="h-8 text-sm"
                        />
                    </div>
                </div>

                {/* 🔥 SEGUNDA FILA: Modelo | Empresa | Sede */}
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <div>
                        <Label className="text-xs">Modelo (<span className="text-red-500">*</span>)</Label>
                        <SearchableSelect
                            value={formData.modelo_id || ''}
                            onValueChange={(value) => setFormData({ ...formData, modelo_id: value })}
                            options={modelosFiltrados}
                            error={errors?.modelo_id}
                            placeholder={formData.fabricante_id ? "Seleccionar modelo..." : "Primero seleccione fabricante"}
                            disabled={isDisabled || !formData.fabricante_id || modelosFiltrados.length === 0}
                            emptyMessage={formData.fabricante_id ? "No hay modelos disponibles" : "Seleccione un fabricante primero"}
                            className="h-8 text-sm"
                        />
                        {formData.fabricante_id && modelosFiltrados.length > 0 && (
                            <p className="text-[10px] text-muted-foreground mt-0.5">
                                {modelosFiltrados.length} modelo{modelosFiltrados.length !== 1 ? 's' : ''} disponible{modelosFiltrados.length !== 1 ? 's' : ''}
                            </p>
                        )}
                    </div>

                    <div>
                        <Label className="text-xs">Empresa (<span className="text-red-500">*</span>)</Label>
                        <SearchableSelect
                            value={formData.empresa_id || ''}
                            onValueChange={(value) => setFormData({ ...formData, empresa_id: value })}
                            options={empresas}
                            error={errors?.empresa_id}
                            placeholder="Seleccionar empresa..."
                            disabled={isDisabled}
                            className="h-8 text-sm"
                        />
                    </div>

                    <div>
                        <Label className="text-xs">Sede (<span className="text-red-500">*</span>)</Label>
                        <SearchableSelect
                            value={formData.sede_id || ''}
                            onValueChange={(value) => setFormData({ ...formData, sede_id: value })}
                            options={sedes}
                            error={errors?.sede_id}
                            placeholder="Seleccionar sede..."
                            disabled={isDisabled}
                            className="h-8 text-sm"
                        />
                    </div>
                </div>

                {/* 🔥 TERCERA FILA: Número de Serie | Color */}
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <div>
                        <Label htmlFor="numero_serie" className="text-xs">Número de Serie (<span className="text-red-500">*</span>)</Label>
                        <Input
                            id="numero_serie"
                            value={formData.numero_serie || ''}
                            onChange={(e) => setFormData({ ...formData, numero_serie: e.target.value })}
                            placeholder="Ingrese el número de serie"
                            className={cn("h-8 text-sm", errors?.numero_serie && "border-red-500")}
                            disabled={isDisabled}
                        />
                        {errors?.numero_serie && (
                            <p className="text-xs text-red-500 mt-0.5">{errors.numero_serie}</p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="color" className="text-xs">Color (<span className="text-red-500">*</span>)</Label>
                        <Input
                            id="color"
                            value={formData.color || ''}
                            onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                            placeholder="Ingrese el color"
                            className={cn("h-8 text-sm", errors?.color && "border-red-500")}
                            disabled={isDisabled}
                        />
                        {errors?.color && (
                            <p className="text-xs text-red-500 mt-0.5">{errors.color}</p>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}