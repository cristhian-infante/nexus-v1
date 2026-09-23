// resources/js/components/inventario/equipos/EquipoForm.tsx

import { Head, router, useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Save, Loader2, Pencil } from "lucide-react";
import { EquipoBasicInfo } from "./formulario/EquipoBasicInfo";
import { EquipoNetworkInfo } from "./formulario/EquipoNetworkInfo";
import { EquipoRemoteAccess } from "./formulario/EquipoRemoteAccess";
import { EquipoMaintenance } from "./formulario/EquipoMaintenance";
import { EquipoEvidencias } from "./formulario/EquipoEvidencias";
import { useRef, useState } from "react";
import type { OpcionSoftware, SoftwareInstalado } from "../types";

interface EquipoFormProps {
    equipo?: any;
    tipoActivos: any[];
    fabricantes: any[];
    modelos: any[];
    proveedores: any[];
    empresas: any[];
    sedes: any[];
    antivirus: OpcionSoftware[];
    sistemasOperativos: OpcionSoftware[];
    aplicaciones: OpcionSoftware[];
    isEditing?: boolean;
    isEdit?: boolean;
    onSuccess?: () => void;
    onCancel?: () => void;
}

export function EquipoForm({
    equipo = null,
    tipoActivos,
    fabricantes,
    modelos,
    proveedores,
    empresas,
    sedes,
    antivirus,
    sistemasOperativos,
    aplicaciones,
    isEditing,
    isEdit,
    onSuccess,
    onCancel
}: EquipoFormProps) {
    const isEditMode = (isEdit !== undefined ? isEdit : isEditing) ?? !!equipo?.id;
    const evidenciasRef = useRef<any>(null);
    const [isSubiendoEvidencias, setIsSubiendoEvidencias] = useState(false);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        etiqueta: equipo?.etiqueta || '',
        estado: equipo?.estado || 'DISPONIBLE',
        tipo_activo_id: equipo?.tipo_activo_id || '',
        fabricante_id: equipo?.fabricante_id || '',
        modelo_id: equipo?.modelo_id || '',
        empresa_id: equipo?.empresa_id || '',
        sede_id: equipo?.sede_id || '',
        numero_serie: equipo?.numero_serie || '',
        color: equipo?.color || '',
        ip: equipo?.ip || '',
        mac_wifi: equipo?.mac_wifi || '',
        mac_ethernet: equipo?.mac_ethernet || '',
        nombre_pc: equipo?.nombre_pc || '',
        nombre_usuario_pc: equipo?.nombre_usuario_pc || '',
        dominio: equipo?.dominio || '',
        os_licenciado: equipo?.os_licenciado || false,
        // Software instalado (equipo_software): el backend los envía como sistema_operativo / antivirus / aplicaciones
        sistema_operativo_id: equipo?.sistema_operativo?.id ? String(equipo.sistema_operativo.id) : '',
        antivirus_id: equipo?.antivirus?.id ? String(equipo.antivirus.id) : '',
        aplicaciones: (equipo?.aplicaciones ?? []).map((a: SoftwareInstalado) => String(a.id)) as string[],
        vpn: equipo?.vpn || '',
        tipo_acceso_remoto: equipo?.tipo_acceso_remoto || '',
        codigo_acceso_remoto: equipo?.codigo_acceso_remoto || '',
        ultimo_mantenimiento: equipo?.ultimo_mantenimiento || '',
        notas_condicion: equipo?.notas_condicion || '',
        evidencias: [],
        evidencias_eliminar: [],
        evidencias_notas: {},
    });

    // 🔥 Función para subir evidencias
    const subirEvidencias = (equipoId: string | number) => {
        if (!equipoId || !data.evidencias || data.evidencias.length === 0) {
            return;
        }

        setIsSubiendoEvidencias(true);
        const formData = new FormData();
        formData.append('equipo_id', String(equipoId));

        data.evidencias.forEach((evidencia: any, index: number) => {
            if (evidencia.file instanceof File) {
                formData.append(`evidencias[${index}][file]`, evidencia.file);
                formData.append(`evidencias[${index}][categoria]`,
                    evidencia.categoria.toUpperCase().replace(/ /g, '_')
                );
                formData.append(`evidencias[${index}][tipo_evento]`,
                    evidencia.tipo_evento.toUpperCase().replace(/ /g, '_')
                );
                formData.append(`evidencias[${index}][notas]`, evidencia.notas || '');
            }
        });

        router.post('/inventario/evidencias', formData, {
            forceFormData: true,
            preserveScroll: true,
            preserveState: true,
            headers: {
                'Content-Type': 'multipart/form-data',
            },
            onSuccess: () => {
                setIsSubiendoEvidencias(false);
                if (window.__clearEvidencias) {
                    window.__clearEvidencias();
                }
                // 🔥 Limpiar evidencias del formData
                setData('evidencias', []);
            },
            onError: (err) => {
                setIsSubiendoEvidencias(false);
                //console.error('Error al subir evidencias:', err);
            }
        });
    };

    const handleSubmit = () => {
        if (isEditMode) {
            // 🔥 MODO EDICIÓN
            if (!equipo?.id) return;

            put(`/inventario/equipos/${equipo.id}`, {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    // Subir nuevas evidencias si existen
                    if (data.evidencias && data.evidencias.length > 0) {
                        subirEvidencias(equipo.id);
                    }
                    onSuccess?.();
                },
                onError: (errors) => {
                    //console.error('Errores al actualizar:', errors);
                }
            });
        } else {
            // 🔥 MODO CREACIÓN
            post('/inventario/equipos', {
                preserveScroll: true,
                preserveState: true,
                onSuccess: (response: any) => {
                    // 🔥 Obtener el ID de la respuesta del servidor
                    const nuevoEquipo = response?.props?.equipo || response?.props?.flash?.equipo;
                    const nuevoEquipoId = nuevoEquipo?.id || response?.props?.equipo_id;

                    //console.log('✅ Equipo creado con ID:', nuevoEquipoId);

                    if (nuevoEquipoId) {
                        // Subir evidencias con el ID del equipo creado
                        if (data.evidencias && data.evidencias.length > 0) {
                            subirEvidencias(nuevoEquipoId);
                        }
                    } else {
                        //console.warn('⚠️ No se pudo obtener el ID del equipo creado');
                    }

                    if (window.__clearEvidencias) {
                        window.__clearEvidencias();
                    }
                    reset();
                    onSuccess?.();
                },
                onError: (errors) => {
                    //console.error('Errores al crear equipo:', errors);
                }
            });
        }
    };

    // 🔥 Determinar el equipoId para el componente de evidencias
    const equipoId = isEditMode ? equipo?.id : null;

    return (
        <>
            <Head title={isEditMode ? 'Editar Equipo' : 'Crear Equipo'} />
            <div className="flex h-full flex-1 flex-col gap-3 overflow-hidden rounded-xl p-4">
                <div className="sticky top-0 z-10 -mx-4 flex flex-col gap-2 border-b bg-background/95 px-4 pb-3 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-lg font-bold leading-tight">
                            {isEditMode ? 'Editar Equipo' : 'Crear Equipo'}
                        </h1>
                        <p className="text-xs text-muted-foreground">
                            {isEditMode ? 'Modifica la información del equipo' : 'Crea un nuevo equipo en el inventario'}
                            {isEditMode && equipo && (
                                <> {' · '} <span className="font-medium text-foreground">{equipo.etiqueta}</span></>
                            )}
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={onCancel || (() => window.history.back())}
                            disabled={processing || isSubiendoEvidencias}
                        >
                            Cancelar
                        </Button>
                        <Button
                            size="sm"
                            onClick={handleSubmit}
                            disabled={processing || isSubiendoEvidencias}
                        >
                            {processing || isSubiendoEvidencias ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    {isSubiendoEvidencias ? 'Subiendo evidencias...' : isEditMode ? 'Actualizando...' : 'Guardando...'}
                                </>
                            ) : (
                                <>
                                    {isEditMode ? <Pencil className="mr-2 h-4 w-4" /> : <Save className="mr-2 h-4 w-4" />}
                                    {isEditMode ? 'Actualizar' : 'Guardar'}
                                </>
                            )}
                        </Button>
                    </div>
                </div>

                <div className="space-y-3 overflow-y-auto pb-2">
                    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                        <div className="space-y-3">
                            <EquipoBasicInfo
                                formData={data}
                                setFormData={setData}
                                errors={errors}
                                tipoActivos={tipoActivos}
                                fabricantes={fabricantes}
                                modelos={modelos}
                                proveedores={proveedores}
                                empresas={empresas}
                                sedes={sedes}
                                isEditMode={isEditMode}
                            />
                            <EquipoMaintenance
                                formData={data}
                                setFormData={setData}
                                errors={errors}
                                isEditMode={isEditMode}
                            />
                        </div>
                        <div className="space-y-3">
                            <EquipoNetworkInfo
                                formData={data}
                                setFormData={setData}
                                errors={errors}
                                sistemasOperativos={sistemasOperativos}
                                antivirus={antivirus}
                                aplicaciones={aplicaciones}
                                isEditMode={isEditMode}
                            />
                            <EquipoRemoteAccess
                                formData={data}
                                setFormData={setData}
                                errors={errors}
                                isEditMode={isEditMode}
                            />
                        </div>
                    </div>

                    <EquipoEvidencias
                        ref={evidenciasRef}
                        formData={data}
                        setFormData={setData}
                        errors={errors}
                        isEditMode={isEditMode}
                        equipoId={equipoId} // 🔥 En CREATE es null, en EDIT es el ID
                        evidencias={equipo?.evidencias || []}
                        isSubmitting={processing || isSubiendoEvidencias}
                        tipoEventoForzado={isEditMode ? undefined : "REGISTRO_INICIAL"}
                    />
                </div>
            </div>
        </>
    );
}