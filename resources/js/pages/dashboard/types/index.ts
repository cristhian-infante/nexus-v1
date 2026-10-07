// resources/js/pages/dashboard/types/index.ts

export type DistribucionPorTipo = Record<string, number>;

// ✅ NUEVO
export interface PermisosDashboard {
    ver_inventario_global: boolean;
}

export interface Asignacion {
    id: number;
    solicitud_id: number | null;
    equipo_id: number;
    persona_id: number;
    fecha_asignacion: string;
    entregado_por: number | null;
    motivo_asignacion: string;
    fecha_devolucion: string | null;
    fecha_devolucion_estimada: string | null;
    recibido_por: number | null;
    motivo_devolucion: string | null;
    observaciones: string | null;
    tipo_asignacion: string | null;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    creado_por: number | null;
    actualizado_por: number | null;
    eliminado_por: number | null;
    equipo?: Equipo;
    persona?: Persona;
    creador?: Usuario;
    actualizador?: Usuario;
}

export interface Equipo {
    id: number;
    etiqueta: string;
    /** Evidencias propias del equipo (las de cada asignación vienen en sus asignaciones) */
    evidencias?: Array<Record<string, unknown>>;
    estado: string;
    tipo_activo_id: number;
    fabricante_id: number;
    modelo_id: number;
    empresa_id: number;
    sede_id: number;
    numero_serie: string;
    color: string;
    ip: string | null;
    mac_wifi: string | null;
    mac_ethernet: string | null;
    nombre_pc: string | null;
    nombre_usuario_pc: string | null;
    dominio: string | null;
    os_licenciado: boolean;
    vpn: string | null;
    accesos_remotos: { herramienta: string; codigo: string }[] | null;
    ultimo_mantenimiento: string | null;
    notas_condicion: string | null;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    creado_por: number | null;
    actualizado_por: number | null;
    eliminado_por: number | null;
    tipo_activo?: TipoActivo;
    fabricante?: Fabricante;
    modelo?: Modelo;
    sistema_operativo?: SistemaOperativo | null;
    antivirus?: Antivirus | null;
    empresa?: Empresa;
    sede?: Sede;
    asignaciones?: Asignacion[];
    asignacion_actual?: Asignacion;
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
    creado_por: number | null;
    actualizado_por: number | null;
    eliminado_por: number | null;
}

export interface TipoActivo {
    id: number;
    abreviatura: string;
    nombre: string;
    descripcion: string;
    estado: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    creado_por: number | null;
    actualizado_por: number | null;
    eliminado_por: number | null;
}

export interface Fabricante {
    id: number;
    nombre: string;
    estado: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    creado_por: number | null;
    actualizado_por: number | null;
    eliminado_por: number | null;
}

export interface Modelo {
    id: number;
    tipo_activo_id: number;
    fabricante_id: number;
    nombre: string;
    cpu: string | null;
    ram_gb: number | null;
    disco_duro_gb: number | null;
    tipo_disco_duro: string | null;
    ssd_gb: number | null;
    gpu: string | null;
    motherboard: string | null;
    estado: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    creado_por: number | null;
    actualizado_por: number | null;
    eliminado_por: number | null;
}

export interface SistemaOperativo {
    id: number;
    nombre_mostrar: string;
    nombre: string;
    version: string;
    descripcion: string;
    estado: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    creado_por: number | null;
    actualizado_por: number | null;
    eliminado_por: number | null;
}

export interface Antivirus {
    id: number;
    nombre: string;
    version: string;
    estado: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    creado_por: number | null;
    actualizado_por: number | null;
    eliminado_por: number | null;
}

export interface Empresa {
    id: number;
    ruc: string;
    razon_social: string;
    abreviatura: string;
    es_matriz: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    estado: boolean;
    creado_por: number | null;
    actualizado_por: number | null;
    eliminado_por: number | null;
}

export interface Sede {
    id: number;
    nombre: string;
    localidad: string;
    pais: string;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    estado: boolean;
    creado_por: number | null;
    actualizado_por: number | null;
    eliminado_por: number | null;
}

export interface Usuario {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    estado: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    two_factor_confirmed_at: string | null;
    persona_id: number;
    must_change_password: boolean;
    password_changed_at: string | null;
    creado_por: number | null;
    actualizado_por: number | null;
    eliminado_por: number | null;
}

export interface Estadisticas {
    // Totales generales
    total_equipos: number;
    total_equipos_global: number;
    equipos_activos: number;
    equipos_asignados: number;

    // Totales por estado
    equipos_disponibles: number;
    equipos_reservados: number;
    equipos_mantenimiento: number;
    equipos_inactivos: number;
    equipos_inoperativos: number;
    equipos_reparacion: number;

    // Distribución por tipo (del usuario actual)
    tipos_equipos: Record<string, number>;

    // Distribución GLOBAL por tipo × estado
    equipos_disponibles_por_tipo: DistribucionPorTipo;
    equipos_asignados_por_tipo: DistribucionPorTipo;
    equipos_reservados_por_tipo: DistribucionPorTipo;
    equipos_mantenimiento_por_tipo: DistribucionPorTipo;
    equipos_inactivos_por_tipo: DistribucionPorTipo;
    equipos_inoperativos_por_tipo: DistribucionPorTipo;
    equipos_reparacion_por_tipo: DistribucionPorTipo;
}

export interface UsuarioDashboard {
    id: number;
    nombres: string;
    apellidos: string;
    nombre_completo: string;
    correo: string;
    cargo: string;
}

export interface DashboardProps {
    asignaciones: Asignacion[];
    estadisticas: Estadisticas;
    usuario: UsuarioDashboard | null;
    permisos: PermisosDashboard;   // ✅ NUEVO
    panel: PanelDashboard;
    detalleEstado: DetalleEstado | null;
}

/** Tabla del estado elegido en las tarjetas del inventario (DashboardService::equiposPorEstado). */
export interface DetalleEstado {
    estado: string;
    busqueda: string;
    equipos: {
        data: {
            id: number;
            etiqueta: string;
            tipo: string | null;
            fabricante: string | null;
            modelo: string | null;
            numero_serie: string | null;
            nombre_pc: string | null;
            sede: string | null;
            usuario: string | null;
            asignado_desde: string | null;
        }[];
        current_page: number;
        last_page: number;
        from: number | null;
        to: number | null;
        total: number;
    };
}

/** Tickets que se listan en el dashboard (PanelResumen::listaTickets). */
export interface TicketResumen {
    id: number;
    codigo: string;
    titulo: string;
    estado: string;
    estado_label: string;
    prioridad: string;
    prioridad_label: string;
    categoria: string | null;
    vence_resolucion_at: string | null;
    actualizado_at: string | null;
}

/** Bloques de mesa de ayuda, solicitudes y licencias (App\Services\PanelResumen). */
export interface PanelDashboard {
    acciones: { crear_ticket: boolean; crear_solicitud: boolean };
    mios: {
        tickets_activos: number;
        tickets_esperando_respuesta: number;
        tickets_por_confirmar: number;
        solicitudes_en_curso: number;
        solicitudes_por_aprobar: number;
        tickets: TicketResumen[];
        solicitudes: { id: number; codigo: string; persona: string; estado: string; estado_label: string; creada_at: string | null }[];
    };
    soporte: {
        abiertos: number;
        sin_asignar: number;
        vencidos: number;
        mis_asignados: number;
        creados_hoy: number;
        resueltos_semana: number;
        cola: TicketResumen[];
    } | null;
    solicitudesTi: { por_atender: number; en_atencion: number } | null;
    licencias: {
        por_vencer: number;
        vencidas: number;
        instalaciones_sin_licencia: number;
        proximas: { id: number; software: string; fecha_vencimiento: string | null; dias_para_vencer: number | null; vigencia: string }[];
    } | null;
}

export interface DashboardShowProps {
    equipo: Equipo;
    usuario_actual: {
        id: number;
        nombres: string;
        apellidos: string;
        nombre_completo: string;
    } | null;
}