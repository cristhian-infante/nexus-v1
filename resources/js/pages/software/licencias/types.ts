// resources/js/pages/software/licencias/types.ts
import type { PaginatedResponse } from '@/types/pagination';
import type { FilterValues } from '@/types/filters';

export type TipoLicencia = 'perpetua' | 'suscripcion' | 'oem' | 'volumen' | 'gratuita';
export type Vigencia = 'sin_vencimiento' | 'vigente' | 'por_vencer' | 'vencida';

export interface Licencia {
    id: number;
    software_id: number;
    tipo_licencia: TipoLicencia;
    cantidad_puestos: number;
    proveedor: string | null;
    numero_documento: string | null;
    documento_url: string | null;
    costo: string | null;
    moneda: 'PEN' | 'USD' | null;
    fecha_adquisicion: string | null;
    fecha_inicio: string | null;
    fecha_vencimiento: string | null;
    observaciones: string | null;
    estado: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    // Calculados en el backend (Licencia::$appends). La clave NUNCA viene: se pide aparte.
    vigencia: Vigencia;
    dias_para_vencer: number | null;
    tiene_clave: boolean;
    instalaciones_count?: number;
    // Instalaciones del mismo software que esperan licencia
    sin_licencia_count?: number;
    software?: { id: number; tipo: string; nombre: string; nombre_mostrar: string | null; version: string } | null;
    creador?: { name: string } | null;
    actualizador?: { name: string } | null;
    eliminador?: { name: string } | null;
}

export interface SoftwareOpcion {
    id: number;
    nombre: string;
    tipo: string;
    requiere_licencia: boolean;
}

export interface Opcion {
    value: string;
    label: string;
}

export type LicenciasPageProps = {
    licencias: PaginatedResponse<Licencia>;
    countDeleted: number;
    search?: string;
    filters: FilterValues;
    resumen: Record<Vigencia, number>;
    softwareOpciones: SoftwareOpcion[];
    tiposLicencia: Opcion[];
    diasPorVencer: number;
};
