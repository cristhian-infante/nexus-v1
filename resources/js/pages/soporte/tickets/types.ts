// resources/js/pages/soporte/tickets/types.ts
import type { PaginatedResponse } from '@/types/pagination';
import type { FilterValues } from '@/types/filters';

export type Opcion = { value: string; label: string };

export type Tecnico = { id: number; name: string };

export type EstadoPlazo =
    | 'a_tiempo'
    | 'por_vencer'
    | 'vencida'
    | 'pausada'
    | 'cumplida'
    | 'incumplida'
    | 'sin_plazo';

export type SlaResolucion = {
    estado: EstadoPlazo;
    vence_at: string | null;
    restante_segundos: number | null;
    pausado_desde: string | null;
};

export type SlaRespuesta = {
    estado: 'pendiente' | 'vencida' | 'cumplida' | 'incumplida' | 'sin_plazo';
    vence_at: string | null;
    cumplida_at: string | null;
};

export type EstadoTicket =
    'nuevo' | 'en_progreso' | 'esperando_usuario' | 'resuelto' | 'cerrado';
export type PrioridadTicket = 'baja' | 'media' | 'alta' | 'critica';
export type GrupoTicket = 'soporte' | 'apps';

export type TicketResumen = {
    id: number;
    codigo: string;
    titulo: string;
    grupo: GrupoTicket;
    estado: EstadoTicket;
    estado_etiqueta: string;
    prioridad: PrioridadTicket;
    prioridad_etiqueta: string;
    categoria: string | null;
    categoria_icono: string | null;
    creador: string | null;
    asignado: string | null;
    asignado_id: number | null;
    sede: string | null;
    created_at: string;
    updated_at: string;
    respuestas_count: number | null;
    sla: SlaResolucion;
};

export type Adjunto = {
    id: number;
    nombre: string;
    mime: string | null;
    tamano: number;
    es_imagen: boolean;
};

export type TicketDetalle = TicketResumen & {
    descripcion: string;
    solucion: string | null;
    grupo_etiqueta: string;
    modulo_siga: string | null;
    actualizacion_siga: string | null;
    aplicacion: string | null;
    equipo: {
        id: number;
        etiqueta: string;
        tipo: string | null;
        modelo: string | null;
    } | null;
    creador_correo: string | null;
    resuelto_at: string | null;
    sla_detalle: { respuesta: SlaRespuesta; resolucion: SlaResolucion };
    cierre_automatico_at: string | null;
    cerrado_por_silencio: boolean;
    cerrado_at: string | null;
    adjuntos: Adjunto[];
};

export type Comentario = {
    id: number;
    cuerpo: string | null;
    es_interno: boolean;
    autor: string | null;
    es_mio: boolean;
    es_de_quien_reporto: boolean;
    created_at: string;
    adjuntos: Adjunto[];
};

export type Historial = {
    id: number;
    campo: string;
    valor_anterior: string | null;
    valor_nuevo: string | null;
    usuario: string;
    created_at: string;
};

export type LimitesAdjuntos = {
    extensiones: string[];
    maxKb: number;
    maxArchivos: number;
};

export type TicketsIndexProps = {
    tickets: PaginatedResponse<TicketResumen>;
    search: string;
    filters: FilterValues;
    esTi: boolean;
    puedeRepartir: boolean;
    tecnicos: Tecnico[];
    resumen: {
        activos: number;
        resueltos_por_confirmar: number;
        asignados?: number;
        sin_asignar?: number;
        vencidos?: number;
    };
    estados: Opcion[];
    prioridades: Opcion[];
    grupos: Opcion[];
};

export type CategoriaFormulario = {
    id: number;
    nombre: string;
    descripcion: string | null;
    grupo: GrupoTicket;
    pregunta: 'modulo_siga' | 'aplicacion' | null;
    icono: string;
};

export type TicketsCreateProps = {
    categorias: CategoriaFormulario[];
    grupos: Opcion[];
    modulosSiga: { id: number; nombre: string }[];
    aplicaciones: { id: number; nombre: string; descripcion: string | null }[];
    actualizacionesSiga: Opcion[];
    sedes: { id: number; nombre: string }[];
    sedeUsuario: number | null;
    misEquipos: { id: number; etiqueta: string; descripcion: string }[];
    limitesAdjuntos: LimitesAdjuntos;
};

export type TicketsShowProps = {
    ticket: TicketDetalle;
    comentarios: Comentario[];
    historial: Historial[];
    puede: {
        gestionar: boolean;
        tomar: boolean;
        asignar: boolean;
        cerrar: boolean;
        comentar: boolean;
        notaInterna: boolean;
        verNotasInternas: boolean;
        confirmar: boolean;
        reabrir: boolean;
    };
    tecnicos: Tecnico[];
    estados: Opcion[];
    prioridades: Opcion[];
    limitesAdjuntos: LimitesAdjuntos;
};
