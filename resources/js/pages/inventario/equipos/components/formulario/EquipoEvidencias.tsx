import { forwardRef, useEffect, useImperativeHandle, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { toast } from 'sonner';
import { EvidenceHeader } from '../evidencias/EvidenceHeader';
import { EvidenceToolbar } from '../evidencias/EvidenceToolbar';
import { EvidenceEmptyState } from '../evidencias/EvidenceEmptyState';
import { EvidenceUploadPanel } from '../evidencias/EvidenceUploadPanel';
import { EvidenceStats } from '../evidencias/EvidenceStats';
import { EvidenceGroup } from '../evidencias/EvidenceGroup';
import { EvidenceViewer } from '../evidencias/viewer/EvidenceViewer';
import { CATEGORIAS, MAX_FOTOS_POR_CATEGORIA } from '../evidencias/constants';
import { getImageUrl } from '../evidencias/utils';
import { FotoPendiente, FotoExistente, FotoParaVer } from '../evidencias/types';

// ============================================================
//  Reglas de contexto
// ============================================================
const EVENTOS_CON_ASIGNACION = ['ENTREGA', 'DEVOLUCION'];

type ContextoEvidencia = 'equipo' | 'asignacion';

const resolverContexto = (evento: string): ContextoEvidencia =>
    EVENTOS_CON_ASIGNACION.includes(evento) ? 'asignacion' : 'equipo';

// ============================================================
//  Helper: extraer nombre de la persona desde una foto
// ============================================================
const getNombrePersona = (foto: any): string | null => {
    const persona = foto?.asignacion?.persona;
    if (!persona) return null;

    if (persona.nombres && persona.apellidos) {
        return `${persona.nombres} ${persona.apellidos}`.trim();
    }
    return persona.nombre_completo || null;
};

// ============================================================
//  Props
// ============================================================
interface EquipoEvidenciasProps {
    formData: any;
    setFormData: (data: any) => void;
    errors?: any;
    isEditMode?: boolean;
    equipoId?: string | number | null;
    evidencias?: any[];
    isSubmitting?: boolean;
    tipoEventoForzado?: string;
}

// ============================================================
//  Componente
// ============================================================
export const EquipoEvidencias = forwardRef<any, EquipoEvidenciasProps>(({
    formData,
    setFormData,
    errors,
    isEditMode = false,
    equipoId,
    evidencias = [],
    isSubmitting = false,
    tipoEventoForzado,
}, ref) => {
    const [fotosExistentes, setFotosExistentes] = useState<FotoExistente[]>([]);
    const [fotosPendientes, setFotosPendientes] = useState<FotoPendiente[]>([]);
    const [vista, setVista] = useState<'grid' | 'list'>('grid');
    const [mostrarUpload, setMostrarUpload] = useState(false);
    const [fotoSeleccionada, setFotoSeleccionada] = useState<FotoParaVer | null>(null);
    const [indiceSeleccionado, setIndiceSeleccionado] = useState(0);

    const [eventoActivo, setEventoActivo] = useState<string | undefined>(undefined);

    // ============================================================
    //  Contar fotos por categoría + EVENTO
    // ============================================================
    const contarFotosPorCategoria = (categoria: string, evento?: string): number => {
        const catNormalizada = categoria.toUpperCase().replace(/ /g, '_');
        const evNormalizado = evento?.toUpperCase().replace(/ /g, '_');

        const match = (f: any) => {
            const catOk = f.categoria?.toUpperCase() === catNormalizada;
            const evOk = !evNormalizado || (f.evento || f.tipo_evento)?.toUpperCase() === evNormalizado;
            return catOk && evOk;
        };

        const existentes = fotosExistentes.filter((f) => !f.eliminada && match(f)).length;
        const pendientes = fotosPendientes.filter(match).length;
        return existentes + pendientes;
    };

    // ============================================================
    //  Agrupar fotos por evento + contexto + fecha + persona
    // ============================================================
    const fotosAgrupadasPorEvento = useMemo(() => {
    const grupos = new Map<
        string,
        {
            clave: string;
            evento: string;
            fotos: any[];
            contexto: ContextoEvidencia;
            fechaMasAntigua: string | null;
            personaNombre: string | null;
        }
    >();

    const agregarAlGrupo = (foto: any, esPendiente: boolean) => {
        const evento = foto.evento || foto.tipo_evento || 'OTRO';
        const contexto: ContextoEvidencia = EVENTOS_CON_ASIGNACION.includes(evento) 
            ? 'asignacion' 
            : 'equipo';

        // ✅ CLAVE: evento + asignacion_id (para separar personas)
        const asignacionId = foto.asignacion_id || foto.asignacion?.id || null;
        const clave = contexto === 'asignacion'
            ? `${evento}::${asignacionId ?? 'null'}`
            : evento;

        if (!grupos.has(clave)) {
            grupos.set(clave, {
                clave,
                evento,
                fotos: [],
                contexto,
                fechaMasAntigua: null,
                personaNombre: null,
            });
        }

        const grupo = grupos.get(clave)!;
        grupo.fotos.push({ ...foto, esPendiente });

        // Extraer nombre de persona
        if (contexto === 'asignacion' && !grupo.personaNombre) {
            const nombre = getNombrePersona(foto);
            if (nombre) {
                grupo.personaNombre = nombre;
            }
        }

        // Fecha más antigua
        const fechaFoto = foto.created_at || null;
        if (fechaFoto) {
            if (!grupo.fechaMasAntigua || new Date(fechaFoto) < new Date(grupo.fechaMasAntigua)) {
                grupo.fechaMasAntigua = fechaFoto;
            }
        }
    };

    // Fotos existentes
    fotosExistentes
        .filter((f) => !f.eliminada)
        .forEach((f) => agregarAlGrupo(f, false));

    // Fotos pendientes
    fotosPendientes.forEach((f) => {
        agregarAlGrupo({ ...f, created_at: new Date().toISOString() }, true);
    });

    // Ordenar
    return Array.from(grupos.values()).sort((a, b) => {
        const orden: Record<string, number> = {
            REGISTRO_INICIAL: 0,
            ENTREGA: 1,
            DEVOLUCION: 2,
        };
        const ordA = orden[a.evento] ?? 99;
        const ordB = orden[b.evento] ?? 99;
        if (ordA !== ordB) return ordA - ordB;

        const dateA = a.fechaMasAntigua ? new Date(a.fechaMasAntigua).getTime() : 0;
        const dateB = b.fechaMasAntigua ? new Date(b.fechaMasAntigua).getTime() : 0;
        return dateA - dateB;
        });
    }, [fotosExistentes, fotosPendientes]);

    // ============================================================
    //  Resumen de eventos
    // ============================================================
    const resumenEventos = useMemo(() => {
    const resumen: Record<string, number> = {};
    fotosAgrupadasPorEvento.forEach((grupo) => {
        resumen[grupo.evento] = (resumen[grupo.evento] || 0) + grupo.fotos.length;
    });
        return resumen;
    }, [fotosAgrupadasPorEvento]);

    // ============================================================
    //  Todas las fotos para el visor
    // ============================================================
    const obtenerTodasLasFotos = (): FotoParaVer[] => {
        const todas: FotoParaVer[] = [];

        fotosExistentes
            .filter((f) => !f.eliminada)
            .forEach((f, idx) => {
                todas.push({
                    idExistente: Number(f.id),
                    url: getImageUrl(f),
                    nombre: (f as any).nombre_original || `Foto ${idx + 1}`,
                    nota: (f as any).notas || f.nota || '',
                    esPendiente: false,
                    categoria: f.categoria,
                    evento: f.evento,
                    fecha: f.created_at ? new Date(f.created_at).toLocaleDateString('es-PE') : undefined,
                    estado: 'Guardada',
                });
            });

        fotosPendientes.forEach((f) => {
            todas.push({
                id: f.id,
                url: f.preview || URL.createObjectURL(f.archivo),
                nombre: f.archivo.name,
                nota: f.nota || '',
                esPendiente: true,
                categoria: f.categoria,
                evento: f.evento,
                fecha: new Date().toLocaleDateString('es-PE'),
                estado: 'Pendiente',
            });
        });

        return todas;
    };

    const todasLasFotos = obtenerTodasLasFotos();

    // ============================================================
    //  Subir fotos
    // ============================================================
    const handleSubir = (files: FileList, categoria: string, evento: string) => {
        const eventoFinal = eventoActivo || tipoEventoForzado || evento;
        const eventNormalizado = eventoFinal.toUpperCase().replace(/ /g, '_') as any;
        const catNormalizada = categoria.toUpperCase().replace(/ /g, '_') as any;

        const fotosActuales = contarFotosPorCategoria(catNormalizada, eventNormalizado);
        if (fotosActuales >= MAX_FOTOS_POR_CATEGORIA) {
            toast.error(`Ya hay ${MAX_FOTOS_POR_CATEGORIA} fotos de ${categoria} para este evento`);
            return;
        }

        const filesArray = Array.from(files);
        const disponibles = MAX_FOTOS_POR_CATEGORIA - fotosActuales;
        const filesASubir = filesArray.slice(0, disponibles);

        const nuevasPendientes: FotoPendiente[] = filesASubir.map((file) => ({
            id: `temp-${Date.now()}-${Math.random()}`,
            archivo: file,
            preview: URL.createObjectURL(file),
            categoria: catNormalizada,
            evento: eventNormalizado,
            nota: '',
        }));

        setFotosPendientes((prev) => [...prev, ...nuevasPendientes]);

        const evidenciasData = [
            ...(formData.evidencias || []),
            ...nuevasPendientes.map((f) => ({
                file: f.archivo,
                categoria: f.categoria,
                tipo_evento: f.evento,
                notas: f.nota,
            })),
        ];
        setFormData({ ...formData, evidencias: evidenciasData });

        toast.success(`${nuevasPendientes.length} foto(s) agregada(s)`);

        if (filesASubir.length < filesArray.length) {
            toast.warning(`Solo se agregaron ${disponibles} de ${filesArray.length}`);
        }
    };

    // ============================================================
    //  Eliminar fotos
    // ============================================================
    const eliminarPendiente = (id: string) => {
        const foto = fotosPendientes.find((f) => f.id === id);
        if (foto?.preview) URL.revokeObjectURL(foto.preview);

        const index = fotosPendientes.findIndex((f) => f.id === id);
        setFotosPendientes((prev) => prev.filter((f) => f.id !== id));

        const nuevasEvidencias = [...(formData.evidencias || [])];
        nuevasEvidencias.splice(index, 1);
        setFormData({ ...formData, evidencias: nuevasEvidencias });
    };

    const eliminarExistente = (id: number) => {
        setFotosExistentes((prev) =>
            prev.map((f) => (Number(f.id) === id ? { ...f, eliminada: true } : f))
        );
        setFormData({
            ...formData,
            evidencias_eliminar: [...(formData.evidencias_eliminar || []), id],
        });
        toast.success('Foto marcada para eliminar');
    };

    // ============================================================
    //  Actualizar nota
    // ============================================================
    const actualizarNota = (nota: string) => {
        if (!fotoSeleccionada) return;

        if (fotoSeleccionada.esPendiente && fotoSeleccionada.id) {
            setFotosPendientes((prev) =>
                prev.map((f) => (f.id === fotoSeleccionada.id ? { ...f, nota } : f))
            );
        } else if (fotoSeleccionada.idExistente) {
            setFotosExistentes((prev) =>
                prev.map((f) =>
                    Number(f.id) === fotoSeleccionada.idExistente ? { ...f, notas: nota } : f
                )
            );
            setFormData({
                ...formData,
                evidencias_notas: {
                    ...(formData.evidencias_notas || {}),
                    [fotoSeleccionada.idExistente]: nota,
                },
            });
        }
    };

    // ============================================================
    //  Métricas
    // ============================================================
    const totalFotos =
        fotosExistentes.filter((f) => !f.eliminada).length + fotosPendientes.length;

    const categoriasUsadas = new Set([
        ...fotosExistentes.filter((f) => !f.eliminada).map((f) => f.categoria),
        ...fotosPendientes.map((f) => f.categoria),
    ]).size;

    // ============================================================
    //  Efectos
    // ============================================================
    useEffect(() => {
        if (evidencias && evidencias.length > 0) {
            setFotosExistentes(
                evidencias.map((e: any) => ({
                    ...e,
                    id: e.id,
                    categoria: e.categoria,
                    evento: e.tipo_evento || e.evento,
                    nota: e.notas || e.nota,
                    eliminada: false,
                }))
            );
        }
    }, [evidencias]);

    useImperativeHandle(ref, () => ({
        clearEvidencias: () => {
            fotosPendientes.forEach((f) => {
                if (f.preview) URL.revokeObjectURL(f.preview);
            });
            setFotosPendientes([]);
            setFotosExistentes((prev) => prev.filter((f) => !f.eliminada));
        },
    }));

    useEffect(() => {
        return () => {
            fotosPendientes.forEach((f) => {
                if (f.preview) URL.revokeObjectURL(f.preview);
            });
        };
    }, []);

    // ============================================================
    //  Render
    // ============================================================
    return (
        <Card>
            <CardHeader className="py-3">
                <EvidenceHeader
                    totalFotos={totalFotos}
                    fotosPendientes={fotosPendientes.length}
                    evento={
                        tipoEventoForzado
                            ? tipoEventoForzado
                                .replace(/_/g, ' ')
                                .toLowerCase()
                                .replace(/\b\w/g, (l) => l.toUpperCase())
                            : isEditMode
                            ? 'Edición'
                            : 'Creación'
                    }
                    estado={isEditMode ? 'Modificando' : 'Nuevo'}
                    resumenEventos={resumenEventos}
                />
            </CardHeader>

            <CardContent className="space-y-3">
                <EvidenceToolbar
                    onAgregar={() => {
                        setEventoActivo(undefined);
                        setMostrarUpload(!mostrarUpload);
                    }}
                    onOrdenar={() => {}}
                    vista={vista}
                    onCambiarVista={setVista}
                    deshabilitado={isSubmitting}
                />

                {mostrarUpload && (
                    <EvidenceUploadPanel
                        onSubir={(files, categoria, evento) => {
                            handleSubir(files, categoria, evento);
                            if (eventoActivo) {
                                setMostrarUpload(false);
                                setEventoActivo(undefined);
                            }
                        }}
                        onCancelar={() => {
                            setMostrarUpload(false);
                            setEventoActivo(undefined);
                        }}
                        contarFotosPorCategoria={contarFotosPorCategoria}
                        tipoEventoForzado={tipoEventoForzado}
                        eventoActivo={eventoActivo}
                    />
                )}

                {totalFotos === 0 ? (
                    <EvidenceEmptyState onSeleccionar={() => setMostrarUpload(true)} />
                ) : (
                    <div className="pt-2">
                       {fotosAgrupadasPorEvento.map((grupo, index) => (
                            <EvidenceGroup
                                key={grupo.clave}
                                evento={grupo.evento}
                                contexto={grupo.contexto}
                                fotos={grupo.fotos}
                                fecha={grupo.fechaMasAntigua}
                                personaNombre={grupo.personaNombre}
                                esUltimo={index === fotosAgrupadasPorEvento.length - 1}
                                onVerExistente={(id) => {
                                    const idx = todasLasFotos.findIndex((f) => f.idExistente === id);
                                    if (idx >= 0) {
                                        setIndiceSeleccionado(idx);
                                        setFotoSeleccionada(todasLasFotos[idx]);
                                    }
                                }}
                                onVerPendiente={(id) => {
                                    const idx = todasLasFotos.findIndex((f) => f.id === id);
                                    if (idx >= 0) {
                                        setIndiceSeleccionado(idx);
                                        setFotoSeleccionada(todasLasFotos[idx]);
                                    }
                                }}
                                onReemplazarExistente={() => toast.info('Reemplazo en desarrollo')}
                                onReemplazarPendiente={() => toast.info('Reemplazo en desarrollo')}
                                onEliminarExistente={eliminarExistente}
                                onEliminarPendiente={eliminarPendiente}
                                onAgregar={() => {
                                    setEventoActivo(grupo.evento);
                                    setMostrarUpload(true);
                                }}
                            />
                        ))}
                    </div>
                )}

                <EvidenceStats
                    totalCategoriasUsadas={categoriasUsadas}
                    maxPorCategoria={MAX_FOTOS_POR_CATEGORIA}
                    totalFotos={totalFotos}
                />
            </CardContent>

            {fotoSeleccionada && (
                <EvidenceViewer
                    foto={fotoSeleccionada}
                    onClose={() => {
                        setFotoSeleccionada(null);
                        setIndiceSeleccionado(0);
                    }}
                    indiceActual={indiceSeleccionado}
                    fotos={todasLasFotos}
                    onCambiarFoto={(idx) => {
                        setIndiceSeleccionado(idx);
                        setFotoSeleccionada(todasLasFotos[idx]);
                    }}
                    onNotaChange={actualizarNota}
                    onReemplazar={() => toast.info('Reemplazo en desarrollo')}
                    onEliminar={() => {
                        if (fotoSeleccionada.esPendiente && fotoSeleccionada.id) {
                            eliminarPendiente(fotoSeleccionada.id);
                        } else if (fotoSeleccionada.idExistente) {
                            eliminarExistente(fotoSeleccionada.idExistente);
                        }
                        setFotoSeleccionada(null);
                        setIndiceSeleccionado(0);
                    }}
                />
            )}
        </Card>
    );
});

EquipoEvidencias.displayName = 'EquipoEvidencias';