// resources/js/pages/inventario/asignaciones/types/index.ts

// ============================================================
//  ENTIDADES PRINCIPALES
// ============================================================

export interface Equipo {
    id: number;
    etiqueta: string;
    nombre?: string;
    estado: string;
    numero_serie?: string | null;
    tipo_activo?: { id: number; nombre: string } | null;
    fabricante?: { id: number; nombre: string } | null;
    modelo?: { id: number; nombre: string } | null;
    empresa?: { id: number; nombre?: string; razon_social?: string } | null;
    sede?: { id: number; nombre: string } | null;

    /** Asignación vigente (si el equipo está asignado) */
    asignacion_actual?: {
        id: number;
        persona?: Persona;
        fecha_asignacion?: string;
    } | null;
}

/** Persona que devuelve el buscador por DNI o nombre */
export type PersonaData = Persona;

export interface Persona {
    id: number;
    tipo_documento?: string | null;
    numero_documento?: string | null;
    nombres: string;
    apellidos: string;
    nombre_completo?: string;
    correo?: string | null;
    estado?: boolean;
    empresa_id?: number;
    sede_id?: number | null;
    cargo_id?: number;

    empresa?: {
        id: number;
        ruc?: string;
        razon_social?: string;
        abreviatura?: string;
        nombre?: string;
    } | null;

    cargo?: { id: number; nombre: string } | null;

    /** Usuario del sistema vinculado por correo (si existe) */
    usuario?: { id: number; email: string } | null;
}

export interface Evidencia {
    id: number;
    categoria: string;
    ruta_archivo: string;
    nombre_original: string;
    tipo_evento: 'ENTREGA' | 'DEVOLUCION';
    notas?: string | null;
    url?: string;
    url_thumbnail?: string | null;
}

export interface Acta {
    id: number;
    codigo?: string;
    tipo: string;
    created_at: string;
}

export interface Asignacion {
    id: number;
    equipo_id: number | null;
    persona_id: number | null;
    fecha_asignacion: string;
    fecha_devolucion: string | null;
    fecha_devolucion_estimada: string | null;
    motivo_asignacion: string | null;
    motivo_devolucion?: string | null;
    tipo_asignacion: 'CAMBIO_EQUIPO' | 'PRESTAMO_TEMPORAL' | 'ASIGNACION_DIRECTA' | null;
    observaciones: string | null;
    precio_reposicion: number | null;
    moneda_reposicion: 'PEN' | 'USD';
    nombre_pc?: string | null;
    nombre_usuario_pc?: string | null;

    /** Estado derivado (calculado en backend o accesor) */
    estado?: 'ACTIVA' | 'DEVUELTA';

    /** Auditoría */
    creado_por?: number | null;
    actualizado_por?: number | null;
    eliminado_por?: number | null;
    created_at: string | null;
    updated_at: string | null;
    deleted_at: string | null;

    /** Relaciones */
    equipo?: Equipo | null;
    persona?: Persona | null;
    creador?: { id?: number; name: string } | null;
    actualizador?: { id?: number; name: string } | null;
    eliminador?: { id?: number; name: string } | null;

    evidencias?: Evidencia[];
    actaEntrega?: Acta | null;
    actaDevolucion?: Acta | null;
    actas?: Acta[];
}

// ============================================================
//  CHECKLIST DEL ACTA
// ============================================================

export interface ChecklistActa {
    usuario_admin: boolean;
    vpn: boolean;
    office: boolean;
    siga: boolean;
    antivirus: boolean;
}

// ============================================================
//  CATEGORÍAS Y EVENTOS DE EVIDENCIA
// ============================================================

export type EvidenciaCategoria =
    | 'FRONTAL'
    | 'TRASERA'
    | 'LATERAL'
    | 'TECLADO'
    | 'PANTALLA'
    | 'NUMERO_SERIE'
    | 'DEFECTO'
    | 'OTRO';

export type EvidenciaEvento =
    | 'REGISTRO_INICIAL'
    | 'ENTREGA'
    | 'DEVOLUCION'
    | 'MANTENIMIENTO'
    | 'BAJA'
    | 'INSPECCION';

export const CATEGORIAS_EVIDENCIA: Array<{ value: EvidenciaCategoria; label: string }> = [
    { value: 'FRONTAL', label: 'Frontal' },
    { value: 'TRASERA', label: 'Trasera' },
    { value: 'LATERAL', label: 'Lateral' },
    { value: 'TECLADO', label: 'Teclado' },
    { value: 'PANTALLA', label: 'Pantalla' },
    { value: 'NUMERO_SERIE', label: 'N° de serie' },
    { value: 'DEFECTO', label: 'Defecto' },
    { value: 'OTRO', label: 'Otro' },
];

export const EVENTOS_EVIDENCIA: Array<{ value: EvidenciaEvento; label: string }> = [
    { value: 'REGISTRO_INICIAL', label: 'Registro inicial' },
    { value: 'ENTREGA', label: 'Entrega' },
    { value: 'DEVOLUCION', label: 'Devolución' },
    { value: 'MANTENIMIENTO', label: 'Mantenimiento' },
    { value: 'BAJA', label: 'Baja' },
    { value: 'INSPECCION', label: 'Inspección' },
];

// ============================================================
//  EVIDENCIAS (frontend - archivos locales antes de subir)
// ============================================================

/** Evidencia pendiente (archivo en memoria, aún no subida) */
export interface EvidenciaArchivo {
    id: string;
    file: File;
    preview: string;
    categoria: EvidenciaCategoria | string;
    evento?: EvidenciaEvento | string;
    nota: string;
}

/** Evidencia ya guardada en el backend */
export interface EvidenciaExistente {
    id: number | string;
    ruta_archivo?: string;
    ruta?: string;
    url?: string;
    preview?: string;
    archivo?: File;
    nombre?: string;
    categoria: string;
    evento?: string;
    nota?: string | null;
    eliminada?: boolean;
    created_at?: string;
}

/** Evidencia lista para mostrar en el visor */
export interface EvidenciaParaVer {
    url: string;
    nombre: string;
    nota: string;
    esPendiente: boolean;
    id?: string;
    idExistente?: number;
    categoria?: string;
    evento?: string;
    fecha?: string;
    estado?: string;
}

// ============================================================
//  CONSTANTES DE LÍMITES
// ============================================================

export const MAX_EVIDENCIAS_POR_CATEGORIA = 2;
export const MAX_EVIDENCIAS = CATEGORIAS_EVIDENCIA.length * MAX_EVIDENCIAS_POR_CATEGORIA; // 16
export const MAX_TAMANO_MB = 8;

export const TIPOS_IMAGEN_VALIDOS = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/heic',
];

// ============================================================
//  INFO DE ASIGNACIÓN ACTIVA (verificación de doble asignación)
// ============================================================

export interface AsignacionActivaInfo {
    id?: number;
    equipo_etiqueta: string;
    equipo_nombre?: string;
    tipo_activo?: string | null;
    fecha_asignacion: string;
}

// ============================================================
//  TIPOS DE RESPUESTA
// ============================================================

export interface AsignacionesFilters {
    search?: string;
    estado?: 'ACTIVA' | 'DEVUELTA';
    tipo_asignacion?: string;
}

export interface PaginatedAsignaciones {
    data: Asignacion[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
    path: string;
}

export interface FotoParaVer {
    url: string;
    nombre: string;
    nota: string;
    esPendiente: boolean;
    id?: string;
    idExistente?: number;
    categoria?: string;
    evento?: string;
    fecha?: string;
    estado?: string;
}