// resources/js/pages/inventario/actas/types/types.ts

export type TipoDocumento = 'ENTREGA' | 'DEVOLUCION' | 'VENTA';
export type EstadoAprobacion = 'PENDIENTE' | 'APROBADO' | 'RECHAZADO';
export type EstadoFisicoEquipo = 'BUENO' | 'REGULAR' | 'DAÑADO';

// ============================================================
// ACTA
// ============================================================

export interface Acta {
    id: number;
    asignacion_id: number;
    tipo_documento: TipoDocumento;
    codigo_documento: string;
    version: number;
    estado_aprobacion: EstadoAprobacion;

    // Snapshot de datos al momento de crear el acta
    snapshot_datos: SnapshotDatos | null;
    checklist_configuracion: ChecklistConfiguracion | null;

    // Observaciones
    observaciones_admin: string | null;
    observaciones_usuario: string | null;

    // Rechazo
    motivo_rechazo: string | null;
    rechazado_por: number | null;
    fecha_rechazo: string | null;

    // Datos específicos de devolución
    motivo_devolucion: string | null;
    estado_fisico_equipo: EstadoFisicoEquipo | null;
    accesorios_devueltos: string[] | null;
    causa_averia: 'FALLA_EQUIPO' | 'ERROR_USUARIO' | null;
    costo_reparacion: string | null;
    moneda_reparacion: 'PEN' | 'USD' | null;

    // Datos específicos de venta (formato OSFC-TI-FT-06)
    precio_venta?: string | null;
    moneda_venta?: string | null;
    cronograma_venta?: { item: number; periodo: string; monto: number }[] | null;

    // Aprobación
    aprobado_por: number | null;
    fecha_aprobacion: string | null;

    // Integridad
    hash_documento: string | null;
    url_pdf: string | null;

    // Encadenamiento de versiones
    acta_anterior_id: number | null;

    // Timestamps
    created_at: string;
    updated_at: string;
    deleted_at: string | null;

    // Relaciones
    asignacion?: Asignacion;
    firmas?: Firma[];
    evidencias?: Evidencia[];
    aprobado_por_user?: UserSummary | null;
    rechazado_por_user?: UserSummary | null;
    acta_anterior?: Acta | null;
    actas_posteriores?: Acta[];
}

// ============================================================
// ASIGNACIÓN
// ============================================================

export interface Asignacion {
    id: number;
    equipo_id: number;
    persona_id: number;
    fecha_asignacion: string;
    fecha_devolucion: string | null;
    fecha_devolucion_estimada: string | null;
    motivo_asignacion: string | null;
    observaciones: string | null;
    tipo_asignacion: string | null;
    precio_reposicion?: string | number | null;
    moneda_reposicion?: 'PEN' | 'USD' | null;
    entregado_por: number | null;
    recibido_por: number | null;

    equipo?: Equipo;
    persona?: Persona;
    entregado_por_user?: UserSummary | null;
    recibido_por_user?: UserSummary | null;
}

// ============================================================
// EQUIPO
// ============================================================

export interface Equipo {
    id: number;
    etiqueta: string;
    numero_serie: string | null;
    estado: string;
    color: string | null;
    nombre_pc: string | null;
    nombre_usuario_pc: string | null;
    ip: string | null;
    mac_wifi: string | null;
    mac_ethernet: string | null;
    dominio: string | null;
    notas_condicion: string | null;

    tipo_activo?: CatalogItem;
    fabricante?: CatalogItem;
    modelo?: ModeloItem;
    sistema_operativo?: { id: number; nombre_mostrar: string };
    antivirus?: CatalogItem;
}

export interface ModeloItem extends CatalogItem {
    cpu?: string;
    ram_gb?: number;
    disco_duro_gb?: number;
    ssd_gb?: number;
    gpu?: string;
}

// ============================================================
// PERSONA
// ============================================================

export interface Persona {
    id: number;
    nombres: string;
    apellidos: string | null;
    correo: string | null;
    numero_documento: string | null;
    tipo_documento: string | null;
    departamento: string | null;
    ciudad: string | null;
    pais: string | null;

    empresa?: Empresa;
    sede?: CatalogItem;
    cargo?: CatalogItem;
}

export interface Empresa {
    id: number;
    razon_social: string;
    abreviatura: string;
    ruc: string | null;
}

// ============================================================
// FIRMA
// ============================================================

export interface Firma {
    id: number;
    acta_id: number;
    tipo_firma: TipoDocumento;
    ruta_imagen_firma: string;
    firmado_en: string;
    firmante?: Persona;
}

// ============================================================
// EVIDENCIA
// ============================================================

export interface Evidencia {
    id: number;
    acta_id: number;
    equipo_id: number;
    categoria: string;
    ruta_archivo: string;
    disco: string;
    url?: string;
}

// ============================================================
// SNAPSHOT
// ============================================================

export interface SnapshotDatos {
    equipo: Partial<Equipo>;
    persona: Partial<Persona>;
    empresa: Partial<Empresa>;
    sede: Partial<CatalogItem>;
    asignacion: Partial<Asignacion>;
    valor_penalidad?: number | string | null;
    moneda_penalidad?: string | null;
    meta: {
        generado_en: string;
        generado_por: number | null;
    };
}

export interface ChecklistConfiguracion {
    usuario_admin: boolean;
    vpn: boolean;
    office: boolean;
    siga: boolean;
    antivirus: boolean;
}

// ============================================================
// HELPERS
// ============================================================

export interface CatalogItem {
    id: number;
    nombre: string;
}

export interface UserSummary {
    id: number;
    name: string;
}

export interface ConteosActas {
    pendientes: number;
    aprobadas: number;
    rechazadas: number;
}

export interface StatsActas {
    pendientes: number;
    aprobadas: number;
    rechazadas: number;
    total: number;
}

export interface FiltrosActas {
    tipo_documento?: TipoDocumento | null;
    estado_aprobacion?: EstadoAprobacion | null;
    buscar?: string | null;
}