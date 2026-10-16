// resources/js/pages/operaciones/vacaciones/types.ts
import type { FilterValues } from '@/types/filters';
import type { PaginatedResponse } from '@/types/pagination';

export type EstadoVacacion =
    | 'creado'
    | 'por_revisar'
    | 'pendiente'
    | 'gozando'
    | 'gozado'
    | 'liquidado'
    | 'anulado'
    | 'negras';

export interface VacacionFila {
    id: number;
    codigo: string;
    estado: EstadoVacacion;
    estado_etiqueta: string;
    colaborador: string | null;
    documento: string | null;
    fecha_inicio: string;
    fecha_fin: string;
    dias: number;
    observaciones: string | null;
    tiene_formato: boolean;
    creador: string | null;
    updated_at: string | null;
}

export interface VacacionDetalle extends VacacionFila {
    cargo: string | null;
    empresa: string | null;
    motivo: string | null;
    formato_nombre: string | null;
    formato_subido_at: string | null;
    tiene_formato_firmado: boolean;
    firmante: string | null;
    firmado_at: string | null;
    descripcion_estado: string;
}

export interface Colaborador {
    id: number;
    nombre: string;
    documento: string | null;
}

export interface OpcionEstado {
    value: EstadoVacacion;
    label: string;
}

export interface VacacionesIndexProps {
    vacaciones: PaginatedResponse<VacacionFila>;
    search: string;
    filters: FilterValues;
    estados: OpcionEstado[];
    porRevisar: number;
    colaboradores: Colaborador[];
}

export interface VacacionesMiasProps {
    vacaciones: VacacionFila[];
}

export interface VacacionesShowProps {
    vacacion: VacacionDetalle;
    acciones: {
        subir_formato: boolean;
        revisar: boolean;
        editar: boolean;
        anular: boolean;
        liquidar: boolean;
        negras: boolean;
    };
    esColaborador: boolean;
}
