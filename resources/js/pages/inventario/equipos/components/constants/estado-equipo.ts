// resources/js/constants/estado-equipo.ts
// Debe coincidir EXACTO con el enum de database/migrations/..._create_equipos_table.php
// Si agregas/quitas un valor del enum en la migración, actualiza esta lista (y nada más).

export const ESTADOS_EQUIPO = [
    'DISPONIBLE',
    'ASIGNADO',
    'RESERVADO',
    'INOPERATIVO',
    'EN_MANTENIMIENTO',
    'EN_REPARACION',
    'INACTIVO',
] as const;

export type EstadoEquipo = (typeof ESTADOS_EQUIPO)[number];

/** Label legible para mostrar: EN_MANTENIMIENTO -> "En mantenimiento" */
export function labelEstadoEquipo(estado: string): string {
    return estado
        .toLowerCase()
        .split('_')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
}

/** Opciones listas para pasarle al filtro (FilterConfig.options) */
export const OPCIONES_ESTADO_EQUIPO = ESTADOS_EQUIPO.map((value) => ({
    label: labelEstadoEquipo(value),
    value,
}));

/** Color del badge por estado, usado en Columns.tsx */
export const ESTADO_EQUIPO_VARIANT: Record<string, string> = {
    DISPONIBLE: 'bg-emerald-100 text-emerald-700',
    ASIGNADO: 'bg-blue-100 text-blue-700',
    RESERVADO: 'bg-amber-100 text-amber-700',
    INOPERATIVO: 'bg-red-100 text-red-700',
    EN_MANTENIMIENTO: 'bg-purple-100 text-purple-700',
    EN_REPARACION: 'bg-orange-100 text-orange-700',
    INACTIVO: 'bg-gray-100 text-gray-600',
};

///Modalidad de Aquisición
export const MODALIDAD_ADQUISICION = [
    'Compra',
    'Alquiler'
] as const;

export type ModalidadAdquisicion = (typeof MODALIDAD_ADQUISICION)[number];

/** Label legible para mostrar: EN_MANTENIMIENTO -> "En mantenimiento" */
export function labelModalidadAdquisicion(modalidad: string): string {
    return modalidad
        .toLowerCase()
        .split('_')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
}

/** Opciones listas para pasarle al filtro (FilterConfig.options) */
export const OPCIONES_MODALIDAD_ADQUISICION = MODALIDAD_ADQUISICION.map((value) => ({
    label: labelModalidadAdquisicion(value),
    value,
}));

/** Color del badge por estado, usado en Columns.tsx */
export const MODALIDAD_ADQUISICION_VARIANT: Record<string, string> = {
    Compra: 'bg-emerald-100 text-emerald-700',
    Alquiler: 'bg-blue-100 text-blue-700',
};