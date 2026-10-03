// types.ts
export interface Fabricante {
    id: number;
    nombre: string;
}

export interface Equipo {
    id: number;
    etiqueta: string;
    estado: string;
    tipo_activo_id: number;
    fabricante_id: number;
    modelo_id: number;
    empresa_id: number;
    sede_id: number;
    numero_serie: string;
    color: string;
    ip: string;
    mac_wifi: string;
    mac_ethernet: string;
    nombre_pc: string;
    nombre_usuario_pc: string;
    dominio: string;
    os_licenciado: boolean;
    vpn: string;
    accesos_remotos: AccesoRemoto[] | null;
    ultimo_mantenimiento: string;
    notas_condicion: string;
    motivo_baja: string;
    creado_por: number;
    actualizado_por: number;
    eliminado_por: number;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    //relaciones
    fabricante: Fabricante;
    tipo_activo: TipoActivo;
    modelo: Modelo;
    sistema_operativo: SistemaOperativo | null;
    antivirus: Antivirus | null;
    aplicaciones: SoftwareInstalado[];
    empresa: Empresa;
    sede: Sede;
    asignacion_actual: Asignacion;
    asignaciones: Asignacion[];
    creador: Usuario | null;
    actualizador: Usuario | null;
    eliminador: Usuario | null;
    // Relaciones que solo carga el detalle (EquipoController::show)
    evidencias?: any[];
    checklist_seguridad?: ChecklistSeguridad | null;
    item_compra?: CompraItem[];
    mantenimientos?: Mantenimiento[];
    estado_historial?: EstadoHistorialItem[];
}

export interface ChecklistSeguridad {
    bloqueo_usb: boolean;
    controles_basc: boolean;
    onedrive: boolean;
    siga: boolean;
    disco_x: boolean;
    bartender: boolean;
    fecha_verificacion: string | null;
    verificador?: Usuario | null;
}

export interface CompraItem {
    id: number;
    precio_compra_soles: string | null;
    precio_compra_dolares: string | null;
    precio_alquiler_soles: string | null;
    precio_alquiler_dolares: string | null;
    garantia_meses: number | null;
    observaciones: string | null;
    compra: {
        id: number;
        numero_documento: string;
        tipo_compra: 'COMPRA' | 'ALQUILER';
        fecha_compra: string;
        proveedor: string | null;
        moneda: 'PEN' | 'USD';
    } | null;
}

export interface Mantenimiento {
    id: number;
    fecha_mantenimiento: string;
    tipo: string;
    descripcion: string | null;
    acciones_realizadas: string | null;
    proximo_mantenimiento: string | null;
}

export interface EstadoHistorialItem {
    id: number;
    estado_anterior: string | null;
    estado_nuevo: string;
    motivo: string | null;
    fecha_cambio: string;
    usuario?: { id: number; name: string } | null;
}

export interface Usuario {
    id: number;
    name: string;
}

export interface TipoActivo {
    id: number;
    nombre: string;
}

export interface Modelo {
    id: number;
    nombre: string;
    cpu: string;
    ram_gb: number;
    tipo_disco_duro: string | null;
    disco_duro_gb: number | null;
    ssd_gb: number;
    gpu: string;
    motherboard: string | null;
}

/** Licencia que usa cada software instalado (null = no tiene asignada). */
export interface LicenciaDeSoftware {
    software: string;
    licencia: {
        id: number;
        tipo: string;
        fecha_vencimiento: string | null;
        vigencia: 'sin_vencimiento' | 'vigente' | 'por_vencer' | 'vencida';
    } | null;
}

/**
 * Registro del catálogo software instalado en el equipo (tabla equipo_software).
 * El backend lo envía como equipo.sistema_operativo, equipo.antivirus y equipo.aplicaciones.
 */
export interface SoftwareInstalado {
    id: number;
    tipo: 'sistema_operativo' | 'aplicacion';
    nombre: string;
    nombre_mostrar: string | null;
    version: string;
    fabricante: string | null;
    pivot?: { licencia_id: number | null; fecha_instalacion: string | null };
}

export type SistemaOperativo = SoftwareInstalado;
export type Antivirus = SoftwareInstalado;

/** Opción de los selects de software en el formulario de equipos */
export interface OpcionSoftware {
    id: number;
    nombre: string;
    nombre_mostrar: string | null;
    version: string;
    nombre_completo: string;
    es_antivirus?: boolean;
}

export interface Empresa {
    id: number;
    razon_social: string;
}

export interface Sede {
    id: number;
    nombre: string;
}

export interface Proveedor {
    id: number;
    razon_social: string;
}

export interface Persona {
    id: number;
    tipo_documento: string | null;
    numero_documento: string;
    nombres: string;
    apellidos: string;
    correo: string;
    empresa_id: number;
    sede_id: number | null;
    cargo_id: number;
    departamento: string | null;
    ciudad: string | null;
    pais: string | null;
    estado: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    creado_por: string | null;
    actualizado_por: string | null;
    eliminado_por: string | null;
}

export interface Asignacion {
    id: number;
    solicitud_id: number | null;
    equipo_id: number;
    persona_id: number;
    fecha_asignacion: string;
    entregado_por: number;
    motivo_asignacion: string;
    fecha_devolucion: string | null;
    recibido_por: string | null;
    motivo_devolucion: string | null;
    observaciones: string;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    creado_por: string | null;
    actualizado_por: string | null;
    eliminado_por: string | null;
    persona: Persona;
}

export interface Activo {
    id: number;
    etiqueta: string;
    estado: string;
    tipo_activo_id: number;
    fabricante_id: number;
    modelo_id: number;
    empresa_id: number;
    sede_id: number;
    numero_serie: string;
    color: string;
    ip: string | null;
    mac_wifi: string;
    mac_ethernet: string | null;
    nombre_pc: string;
    nombre_usuario_pc: string;
    dominio: string | null;
    os_licenciado: boolean;
    vpn: string;
    accesos_remotos: AccesoRemoto[] | null;
    ultimo_mantenimiento: string | null;
    notas_condicion: string | null;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    creado_por: string | null;
    actualizado_por: string | null;
    eliminado_por: string | null;
    creador: string | null;
    actualizador: string | null;
    eliminador: string | null;
    fabricante: Fabricante;
    tipo_activo: TipoActivo;
    modelo: Modelo;
    sistema_operativo: SistemaOperativo | null;
    antivirus: Antivirus | null;
    aplicaciones: SoftwareInstalado[];
    empresa: Empresa;
    sede: Sede;
    asignaciones: Asignacion[];
    asignacion_actual: Asignacion;
}

/** Herramienta de soporte remoto del equipo con su código (Equipo::HERRAMIENTAS_REMOTAS). */
export interface AccesoRemoto {
    herramienta: string;
    codigo: string;
}

export const HERRAMIENTAS_REMOTAS: Record<string, string> = {
    Anydesk: 'AnyDesk',
    Rustdesk: 'RustDesk',
    Teamviewer: 'TeamViewer',
    Otro: 'Otro',
};

/** "AnyDesk · 123 456 789" */
export const textoAccesoRemoto = (a: AccesoRemoto) => `${HERRAMIENTAS_REMOTAS[a.herramienta] ?? a.herramienta} · ${a.codigo}`;
