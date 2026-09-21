export const TIPO_COMPRA_OPTIONS = [
  { value: 'DIRECTA', label: 'Directa' },
  { value: 'CONCURSO', label: 'Concurso' },
  { value: 'LICITACION', label: 'Licitación' },
  { value: 'ALQUILER', label: 'Alquiler' },
] as const;

export const ESTADO_COMPRA_OPTIONS = [
  { value: 'COTIZANDO', label: 'Cotizando' },
  { value: 'APROBADA', label: 'Aprobada' },
  { value: 'PENDIENTE_PAGO', label: 'Pendiente de pago' },
  { value: 'PAGADA', label: 'Pagada' },
  { value: 'RECIBIDA', label: 'Recibida' },
  { value: 'CANCELADA', label: 'Cancelada' },
] as const;

export const MONEDA_OPTIONS = [
  { value: 'PEN', label: 'Soles (PEN)' },
  { value: 'USD', label: 'Dólares (USD)' },
] as const;

export const MAX_DOCUMENTO_SIZE_MB = 10;
export const DOCUMENTO_ACCEPTED_TYPES = '.pdf,.jpg,.jpeg,.png';
