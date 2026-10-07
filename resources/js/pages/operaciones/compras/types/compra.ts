// pages/operaciones/compras/types/compra.ts
// Tipos alineados con la respuesta real del controlador (compra + items.equipo.modelo.fabricante + items.empresa)

export type Moneda = "PEN" | "USD";

export interface Fabricante {
  id: number;
  nombre: string;
}

export interface Modelo {
  id: number;
  nombre: string;
  cpu: string | null;
  ram_gb: number | null;
  disco_duro_gb: number | null;
  tipo_disco_duro: string | null;
  ssd_gb: number | null;
  gpu: string | null;
  fabricante?: Fabricante | null;
}

export interface Equipo {
  id: number;
  etiqueta: string;
  empresa_id?: number | null;
  modelo_id?: number | null;
  estado: string;
  numero_serie: string | null;
  color: string | null;
  nombre_pc: string | null;
  nombre_usuario_pc: string | null;
  modelo?: Modelo | null;
}

export interface Empresa {
  id: number;
  ruc: string | null;
  razon_social: string;
  abreviatura: string | null;
}

export interface TipoCambio {
  id: number;
  compra: string | number;
  venta: string | number;
  fecha?: string;
}

export interface CompraItem {
  id?: number;
  compra_id?: number;
  equipo_id: number;
  empresa_id: number | null;
  precio_compra_soles: string | null;
  precio_compra_dolares: string | null;
  precio_alquiler_soles: string | null;
  precio_alquiler_dolares: string | null;
  garantia_meses: number | null;
  observaciones: string | null;
  equipo?: Equipo | null;
  empresa?: Empresa | null;
}

export interface CompraDocumento {
  id: number;
  compra_id?: number;
  url: string;
}

export interface Compra {
  eliminado_por: any;
  deleted_at: any;
  id: number;
  numero_documento: string;
  tipo_compra: string;
  fecha_compra: string;
  proveedor: string;
  proveedor_contacto: string | null;
  proveedor_telefono: string | null;
  moneda: Moneda | string;
  subtotal: string;
  igv: string;
  total: string;
  tipo_cambio_id: number | null;
  tipo_cambio?: TipoCambio | null;
  condiciones_garantia: string | null;
  observaciones: string | null;
  documentos?: CompraDocumento[];
  created_at: string;
  updated_at: string;
  items?: CompraItem[];
  /** withCount("items") del listado */
  items_count?: number;
  creador?: { id?: number; name: string } | null;
  actualizador?: { id?: number; name: string } | null;
  eliminador?: { id?: number; name: string } | null;
}
// ============================================
// Formulario (Create / Edit)
// ============================================

export interface Option {
  id: number;
  label: string;
}

export interface EquipoOption {
  id: number;
  label: string;
  sublabel: string;
  serie: string | null;
  empresa_id: number | null;
  modelo_id: number | null;
}

export interface CompraFormData {
  numero_documento: string;
  fecha_compra: string;
  proveedor: string;
  proveedor_contacto: string;
  proveedor_telefono: string;
  tipo_compra: "COMPRA" | "ALQUILER" | "";
  moneda: Moneda | "";
  subtotal: string;
  igv: string;
  tipo_cambio_id: string;
  condiciones_garantia: string;
  documentos: string[];
}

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

export type ModelTemplate = Omit<CompraItemForm, "equipo" | "equipo_id" | "observaciones">;

export interface CompraCreateProps {
  tiposCambio: Option[];
  equiposDisponibles: EquipoOption[];
  empresas: Option[];
}

export interface CompraEditProps extends CompraCreateProps {
  compra: Compra;
}