// resources/js/constants/estado-equipo.ts
// Debe coincidir EXACTO con el enum de database/migrations/..._create_equipos_table.php
// Si agregas/quitas un valor del enum en la migración, actualiza esta lista (y nada más).

import { TIPO_COMPRA_OPTIONS } from '@/pages/operaciones/compras/constants/compra.constants';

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

/// Modalidad de adquisición
// No se guarda en equipos: sale del tipo_compra de la compra vinculada (ver EquipoService::filtrarPorModalidad).
// Se reutilizan las mismas opciones del formulario de compras para que siempre coincidan.

/** Equipos sin compra ni alquiler registrado (debe coincidir con EquipoService::SIN_REGISTRO_COMPRA) */
export const SIN_REGISTRO_COMPRA = 'SIN_REGISTRO';

/** Opciones listas para pasarle al filtro (FilterConfig.options) */
export const OPCIONES_MODALIDAD_ADQUISICION = [
    ...TIPO_COMPRA_OPTIONS.map(({ value, label }) => ({ value: value as string, label })),
    { value: SIN_REGISTRO_COMPRA, label: 'Sin compra registrada' },
];

/** Color del badge por modalidad */
export const MODALIDAD_ADQUISICION_VARIANT: Record<string, string> = {
    COMPRA: 'bg-emerald-100 text-emerald-700',
    ALQUILER: 'bg-blue-100 text-blue-700',
    [SIN_REGISTRO_COMPRA]: 'bg-gray-100 text-gray-600',
};