// pages/operaciones/compras/types/compra.ts

import { PaginatedResponse } from "@/types/pagination";

// ============================================
// Enums
// ============================================

export type Moneda = 'PEN' | 'USD';

export type TipoCompra = 'DIRECTA' | 'CONCURSO' | 'LICITACION' | 'ALQUILER';

export type EstadoCompra =
  | 'COTIZANDO'
  | 'APROBADA'
  | 'PENDIENTE_PAGO'
  | 'PAGADA'
  | 'RECIBIDA'
  | 'CANCELADA';

// ============================================
// Opciones (contrato con el backend)
// ============================================

export interface Option {
  id: number;
  label: string;
}

export interface EquipoOption extends Option {
  sublabel: string;
  serie: string | null;
  empresa_id: number | null;
  modelo_id: number | null;
}

export interface UserBasic {
  id: number;
  name: string;
}

// ============================================
// Modelos
// ============================================

export interface Compra {
  creador: any;
  actualizador: any
  eliminador: any
  documento_nombre_original: string | undefined;
  id: number;
  numero_compra: string;
  fecha_compra: string;
  orden_compra: string | null;
  factura_numero: string | null;
  factura_fecha: string | null;
  proveedor: string;
  proveedor_contacto: string | null;
  proveedor_telefono: string | null;
  tipo_compra: TipoCompra;
  estado_compra: EstadoCompra;
  fecha_entrega_estimada: string | null;
  fecha_entrega_real: string | null;
  moneda: Moneda;
  subtotal: string | null;
  igv: string | null;
  total: string | null;
  tipo_cambio_id: number | null;
  forma_pago: string | null;
  dias_credito: number | null;
  condiciones_garantia: string | null;
  observaciones: string | null;
  documento_path: string | null;
  created_at: string | null;
  updated_at: string | null;
  deleted_at: string | null;
  creado_por: UserBasic | null;
  actualizado_por: UserBasic | null;
  eliminado_por: UserBasic | null;

  tipo_cambio?: TipoCambioModel | null;
  items?: CompraItem[];
  items_count?: number;
}

export interface CompraItem {
  id?: number;
  compra_id?: number;
  equipo_id: number;
  empresa_id: number;
  precio_compra_soles: string | null;
  precio_compra_dolares: string | null;
  precio_alquiler_soles: string | null;
  precio_alquiler_dolares: string | null;
  garantia_meses: number | null;
  observaciones: string | null;
  equipo?: EquipoModel;
  empresa?: EmpresaModel;
}

export interface TipoCambioModel {
  id: number;
  fecha: string;
  compra: string | null;
  venta: string | null;
  estado: boolean;
}

export interface EquipoModel {
  id: number;
  etiqueta: string;
  numero_serie: string | null;
  modelo_id?: number;
  empresa_id?: number;
  modelo?: {
    id: number;
    nombre: string;
    fabricante?: { id: number; nombre: string };
  };
}

export interface EmpresaModel {
  id: number;
  razon_social: string;
}

// ============================================
// Form data
// ============================================

export interface CompraItemForm {
  equipo: EquipoOption;
  equipo_id: number;
  empresa_id: string;
  precio_compra_soles: string;
  precio_compra_dolares: string;
  precio_alquiler_soles: string;
  precio_alquiler_dolares: string;
  garantia_meses: string;
  observaciones: string;
}

/**
 * Plantilla por modelo: valores que se heredan a los siguientes
 * items del mismo modelo.
 */
export interface ModelTemplate {
  empresa_id: string;
  precio_compra_soles: string;
  precio_compra_dolares: string;
  precio_alquiler_soles: string;
  precio_alquiler_dolares: string;
  garantia_meses: string;
}

export interface CompraFormData {
  numero_compra: string;
  fecha_compra: string;
  orden_compra: string;
  factura_numero: string;
  factura_fecha: string;
  proveedor: string;
  proveedor_contacto: string;
  proveedor_telefono: string;
  tipo_compra: TipoCompra | '';
  estado_compra: EstadoCompra | '';
  fecha_entrega_estimada: string;
  fecha_entrega_real: string;
  moneda: Moneda | '';
  subtotal: string;
  igv: string;
  tipo_cambio_id: string;
  forma_pago: string;
  dias_credito: string;
  condiciones_garantia: string;
  observaciones: string;
}

// ============================================
// Props de páginas
// ============================================

export interface CompraIndexProps {
  compras: PaginatedResponse<Compra>;
  countDeleted: number;
  search?: string;
}

export interface CompraCreateProps {
  tiposCambio: Option[];
  equiposDisponibles: EquipoOption[];
  empresas: Option[];
}

export interface CompraEditProps extends CompraCreateProps {
  compra: Compra;
}