// resources/js/pages/seguridad/roles/types/index.ts

export interface Permission {
    id: number;
    name: string; // p.ej. "inventario.equipos.ver"
    guard_name: string;
}

export interface Role {
    id: number;
    name: string;
    guard_name: string;
    created_at: string;
    updated_at: string;
    permissions?: Permission[];
    permissions_count?: number;
    users_count?: number;
}

/**
 * Una acción dentro de un submódulo: "ver", "crear", "editar"... con el
 * permiso completo detrás (o undefined si ese submódulo no tiene esa acción).
 */
export interface PermissionAction {
    accion: string;
    label: string;
    permiso: Permission | null;
}

/** Un submódulo agrupa sus acciones en columnas: Fabricantes → ver/crear/editar/eliminar */
export interface PermissionSubgroup {
    key: string;
    label: string;
    acciones: PermissionAction[];
}

/** Un módulo agrupa submódulos: Inventario → Fabricantes, Modelos, Equipos... */
export interface PermissionGroup {
    key: string;
    label: string;
    subgrupos: PermissionSubgroup[];
}
