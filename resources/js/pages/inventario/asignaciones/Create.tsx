// resources/js/pages/inventario/asignaciones/Create.tsx

import { Head, useForm, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { ScannerModal } from '@/components/ui/scanner-modal';
import { AsignacionEvidencias } from './create/components/evidencias/AsignacionEvidencias';
import { useEvidenciasAsignacion } from './create/components/evidencias/hooks/use-evidencias-asignacion';
import { AsignacionActions } from './create/AsignacionActions';
import { CrearPersonaDialog } from './create/CrearPersonaDialog';
import { AsignacionForm } from './create/AsignacionForm';
import {
    ConfirmDialog,
    AsignacionActivaInfo,
} from './create/components/ConfirmDialog';
import { normalizarCategoria } from './create/components/evidencias/viewer/constants';
import { ChecklistConfiguracion, agregarChecklist, checklistInicial } from './components/form/ChecklistConfiguracion';

interface Props {
    equipos: any[];
    personas: any[];
}

export default function CreateAsignacion({ equipos, personas }: Props) {
    usePermissionGuard('inventario.asignaciones.asignar');

    const [scannerOpen, setScannerOpen] = useState(false);
    const [personaModalOpen, setPersonaModalOpen] = useState(false);
    const [isUploading, setIsUploading] = useState(false);

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [asignacionActiva, setAsignacionActiva] =
        useState<AsignacionActivaInfo | null>(null);

    const { data, setData, processing, errors, reset } = useForm({
        equipo_id: '',
        persona_id: '',
        motivo: '',
        notas: '',
        fecha_asignacion: new Date().toISOString().split('T')[0],
    });

    const evidencias = useEvidenciasAsignacion();

    const equipoSeleccionado = equipos.find(
        (e) => String(e.id) === String(data.equipo_id)
    );

    // Checklist del acta: se precarga con lo que ya tiene el equipo elegido
    const [checklist, setChecklist] = useState(() => checklistInicial(equipoSeleccionado));
    useEffect(() => {
        setChecklist(checklistInicial(equipoSeleccionado));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data.equipo_id]);
    const personaSeleccionada = personas.find(
        (p) => String(p.id) === String(data.persona_id)
    );

    const handleScan = (result: string) => {
        const eq = equipos.find((e) => e.etiqueta === result);
        if (eq) {
            setData('equipo_id', String(eq.id));
            toast.success(`Equipo ${eq.etiqueta} encontrado`);
        } else {
            toast.error(`No se encontró el equipo: ${result}`);
        }
    };

    const buildFormData = (confirmarDoble: boolean): FormData => {
        const formData = new FormData();
        formData.append('equipo_id', data.equipo_id);
        formData.append('persona_id', data.persona_id);
        formData.append('fecha_asignacion', data.fecha_asignacion);
        formData.append('observaciones', data.notas || '');
        formData.append('tipo_asignacion', 'ASIGNACION_DIRECTA');
        formData.append('confirmar_doble_asignacion', confirmarDoble ? '1' : '0');
        agregarChecklist(formData, checklist);

        evidencias.evidencias.forEach((ev, i) => {
            formData.append(`evidencias[${i}]`, ev.file);
            formData.append(
                `evidencias_categorias[${i}]`,
                normalizarCategoria(ev.categoria)
            );
            formData.append(`evidencias_notas[${i}]`, ev.nota || '');
        });

        return formData;
    };

    const ejecutarAsignacion = (confirmarDoble: boolean) => {
        setIsUploading(true);
        const formData = buildFormData(confirmarDoble);

        router.post('/inventario/asignaciones/asignar-equipo', formData, {
            preserveScroll: true,
            forceFormData: true,
            onSuccess: () => {
                //toast.success('Equipo asignado correctamente');
                evidencias.limpiar();
                reset();
                setConfirmOpen(false);
                setAsignacionActiva(null);
                router.visit(inventario.asignaciones.index());
            },
            onError: (errs: any) => {
                console.error('🚨 Errores:', errs);

                const tieneDoble =
                    errs?.tiene_asignacion_activa ||
                    errs?.errors?.tiene_asignacion_activa;

                if (tieneDoble) {
                    const raw =
                        errs?.asignacion_activa ??
                        errs?.errors?.asignacion_activa;

                    let info: AsignacionActivaInfo | null = null;

                    try {
                        if (typeof raw === 'string') {
                            info = JSON.parse(raw);
                        } else if (raw && typeof raw === 'object') {
                            info = raw as AsignacionActivaInfo;
                        }
                    } catch (e) {
                        console.error('Error parseando:', e, raw);
                    }

                    // SIEMPRE abre el diálogo aunque info sea null
                    setAsignacionActiva(info);
                    setConfirmOpen(true);
                    return;
                }

                const primerError = Object.values(errs?.errors ?? errs ?? {})[0];
                toast.error(
                    typeof primerError === 'string'
                        ? primerError
                        : 'Error al asignar'
                );
            },
            onFinish: () => setIsUploading(false),
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!data.equipo_id || !data.persona_id) {
            toast.error('Debes seleccionar equipo y persona');
            return;
        }

        ejecutarAsignacion(false);
    };

    const handleConfirmarDoble = () => {
        ejecutarAsignacion(true);
    };

    const handleCancelarDoble = () => {
        setConfirmOpen(false);
        setAsignacionActiva(null);
    };

    return (
        <>
            <Head title="Nueva Asignación" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div>
                    <h1 className="text-2xl font-bold">Nueva Asignación</h1>
                    <p className="text-muted-foreground">
                        Asigna un equipo a una persona
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <AsignacionForm
                        equipos={equipos}
                        personas={personas}
                        equipoId={data.equipo_id}
                        personaId={data.persona_id}
                        fechaAsignacion={data.fecha_asignacion}
                        motivo={data.motivo}
                        notas={data.notas}
                        onEquipoChange={(v) => setData('equipo_id', v)}
                        onPersonaChange={(v) => setData('persona_id', v)}
                        onFechaChange={(v) => setData('fecha_asignacion', v)}
                        onMotivoChange={(v) => setData('motivo', v)}
                        onNotasChange={(v) => setData('notas', v)}
                        onScannerOpen={() => setScannerOpen(true)}
                        onCrearPersonaOpen={() => setPersonaModalOpen(true)}
                        errors={errors}
                        disabled={processing || isUploading}
                    />

                    <ChecklistConfiguracion
                        valor={checklist}
                        onChange={setChecklist}
                        disabled={processing || isUploading}
                    />

                    <AsignacionEvidencias
                        evidencias={evidencias.evidencias}
                        onAgregar={evidencias.agregar}
                        onQuitar={evidencias.quitar}
                        onCambiarCategoria={evidencias.cambiarCategoria}
                        onCambiarNota={evidencias.cambiarNota}
                        conteoPorCategoria={evidencias.conteoPorCategoria}
                    />

                    <AsignacionActions
                        disabled={!data.equipo_id || !data.persona_id}
                        uploading={isUploading}
                    />
                </form>
            </div>

            <ScannerModal
                open={scannerOpen}
                onOpenChange={setScannerOpen}
                onScan={handleScan}
                onError={(err) => toast.error(err)}
            />

            <CrearPersonaDialog
                open={personaModalOpen}
                onOpenChange={setPersonaModalOpen}
            />

            <ConfirmDialog
                open={confirmOpen}
                onOpenChange={setConfirmOpen}
                personaNombre={
                    personaSeleccionada
                        ? `${personaSeleccionada.nombres} ${personaSeleccionada.apellidos}`
                        : 'La persona'
                }
                personaDocumento={personaSeleccionada?.numero_documento}
                equipoNuevo={equipoSeleccionado?.etiqueta || '—'}
                equipoNuevoModelo={
                    equipoSeleccionado
                        ? [
                              equipoSeleccionado.fabricante?.nombre,
                              equipoSeleccionado.modelo?.nombre,
                          ]
                              .filter(Boolean)
                              .join(' ')
                        : undefined
                }
                asignacionActiva={asignacionActiva}
                loading={isUploading}
                onConfirm={handleConfirmarDoble}
                onCancel={handleCancelarDoble}
            />
        </>
    );
}

CreateAsignacion.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Asignaciones', href: inventario.asignaciones.index() },
        { title: 'Nueva Asignación', href: '#' },
    ],
};