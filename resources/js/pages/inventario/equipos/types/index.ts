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
    antivirus_id: number;
    vpn: string;
    tipo_acceso_remoto: string;
    codigo_acceso_remoto: string;
    sistema_operativo_id: number;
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
    sistema_operativo: SistemaOperativo;
    antivirus: Antivirus;
    empresa: Empresa;
    sede: Sede;
    asignacion_actual: Asignacion;
    asignaciones: Asignacion[];
    creador: Usuario | null;
    actualizador: Usuario | null;
    eliminador: Usuario | null;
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

export interface SistemaOperativo {
    id: number;
    nombre: string;
    version: string;
}

export interface Antivirus {
    id: number;
    nombre: string;
    version: string;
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
    solicitud_infra_id: number | null;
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
    antivirus_id: number;
    vpn: string;
    tipo_acceso_remoto: string | null;
    codigo_acceso_remoto: string | null;
    sistema_operativo_id: number;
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
    sistema_operativo: SistemaOperativo;
    antivirus: Antivirus;
    empresa: Empresa;
    sede: Sede;
    asignaciones: Asignacion[];
    asignacion_actual: Asignacion;
}