// resources/js/pages/soporte/solicitudes/types.ts
import type { PaginatedResponse } from '@/types/pagination';

export type Opcion = { value: string; label: string };

export type EstadoSolicitud =
    | 'pend_jefe'
    | 'pend_gerencia'
    | 'aprobada'
    | 'en_atencion'
    | 'completada'
    | 'rechazada'
    | 'cancelada';

export type SolicitudFila = {
    id: number;
    codigo: string;
    persona_nombre: string;
    solicitante: string | null;
    area: string | null;
    estado: EstadoSolicitud;
    estado_etiqueta: string;
    resumen: string;
    aprobador_actual: string | null;
    jefe: string | null;
    gerente: string | null;
    tecnico: string | null;
    created_at: string;
};

export type Bloques = {
    correo?: { tipo: string; licencias: string[]; detalle: string | null };
    siga?: {
        empresas: string[];
        accesos: { modulo: string; permiso: string }[];
        detalle: string | null;
    };
    sap?: { empresas: string[]; modo: string; detalle: string | null };
    ia?: { herramientas: string[]; detalle: string | null };
    equipo?: { items: string[]; detalle: string | null };
};

export type SolicitudDetalle = SolicitudFila & {
    para_quien: 'para_mi' | 'ingreso_nuevo';
    para_quien_etiqueta: string;
    fecha_ingreso: string | null;
    documento: string | null;
    cargo: string | null;
    empresa: string | null;
    sede: string | null;
    supervisor: string | null;
    contacto: string | null;
    canal: string;
    solicitante_correo: string | null;
    aprobada_jefe_at: string | null;
    aprobada_gerente_at: string | null;
    autoaprobada: boolean;
    rechazada_por: string | null;
    motivo_rechazo: string | null;
    en_atencion_at: string | null;
    completada_at: string | null;
    notas_atencion: string | null;
    bloques: Bloques;
    /** Pide equipos del inventario: debe registrar con cuáles se atendió antes de completarse */
    pide_equipos: boolean;
    asignaciones: {
        id: number;
        equipo: string | null;
        fecha: string | null;
        acta_id: number | null;
    }[];
};

export type HistorialSolicitud = {
    id: number;
    accion: string;
    detalle: string | null;
    usuario: string;
    created_at: string;
};

export type SolicitudesIndexProps = {
    solicitudes: PaginatedResponse<SolicitudFila>;
    vista: 'mias' | 'por_aprobar' | 'ti' | 'todas';
    search: string;
    filters: { estado: string[] };
    esTi: boolean;
    resumen: {
        por_aprobar: number;
        mias_activas: number;
        ti_sin_tomar: number | null;
        ti_en_atencion: number | null;
    };
    estados: Opcion[];
};

export type SolicitudesShowProps = {
    solicitud: SolicitudDetalle;
    historial: HistorialSolicitud[];
    puede: {
        aprobar: boolean;
        cancelar: boolean;
        atender: boolean;
        completar: boolean;
    };
    tecnicos: { id: number; name: string }[];
    asignacionesDisponibles: {
        id: number;
        equipo: string | null;
        fecha: string | null;
    }[];
};

export type AreaFormulario = {
    id: number;
    nombre: string;
    jefe: string | null;
    gerente: string | null;
};

export type EmpresaFormulario = {
    id: number;
    razon_social: string;
    abreviatura: string | null;
    aplica_siga: boolean;
    aplica_sap: boolean;
};

export type SolicitudesCreateProps = {
    areas: AreaFormulario[];
    areaSugerida: number | null;
    empresas: EmpresaFormulario[];
    sedes: { id: number; nombre: string }[];
    modulosSiga: { id: number; nombre: string }[];
    yo: {
        nombre: string;
        documento: string | null;
        cargo: string | null;
        empresa_id: number | null;
        sede_id: number | null;
        area_ad: string | null;
        jefe: string | null;
    };
    opciones: {
        paraQuien: Opcion[];
        canales: Opcion[];
        tiposCorreo: Opcion[];
        licencias: Opcion[];
        permisosSiga: Opcion[];
        modosSap: Opcion[];
        herramientasIa: Opcion[];
        equipos: Opcion[];
        telefonia: Opcion[];
    };
};

export type AreaConfig = {
    id: number;
    nombre: string;
    padre_id: number | null;
    padre: string | null;
    jefe_id: number | null;
    jefe: string | null;
    gerente_id: number | null;
    gerente: string | null;
    estado: boolean;
    solicitudes_count: number;
};
