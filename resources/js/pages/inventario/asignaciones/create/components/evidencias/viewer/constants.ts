// ============================================================
//  CONSTANTES DE EVIDENCIAS - ASIGNACIONES
//  Los valores deben coincidir EXACTAMENTE con:
//  - Migración: evidencias.categoria (enum)
//  - Request: AsignarEquipoRequest (in:...)
// ============================================================

export const CATEGORIAS = [
    'FRONTAL',
    'TRASERA',
    'LATERAL',
    'TECLADO',
    'PANTALLA',
    'NUMERO_SERIE',
    'DEFECTO',
    'OTRO',
] as const;

export type CategoriaEvidencia = typeof CATEGORIAS[number];

/** Labels para mostrar al usuario (en español) */
export const CATEGORIA_LABELS: Record<CategoriaEvidencia, string> = {
    FRONTAL: 'Frontal',
    TRASERA: 'Trasera',
    LATERAL: 'Lateral',
    TECLADO: 'Teclado',
    PANTALLA: 'Pantalla',
    NUMERO_SERIE: 'N° de serie',
    DEFECTO: 'Defecto',
    OTRO: 'Otro',
};

export const EVENTOS = [
    'REGISTRO_INICIAL',
    'ENTREGA',
    'DEVOLUCION',
    'MANTENIMIENTO',
    'BAJA',
    'INSPECCION',
] as const;

export type EventoEvidencia = typeof EVENTOS[number];

export const MAX_FOTOS_POR_CATEGORIA = 2;
export const MAX_FOTOS_TOTAL = CATEGORIAS.length * MAX_FOTOS_POR_CATEGORIA; // 16

export const TIPOS_VALIDOS = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/heic',
];

export const TAMANO_MAXIMO_MB = 8;

// ============================================================
//  NORMALIZACIÓN DEFENSIVA
//  Convierte cualquier variante (español, mayúsculas, espacios)
//  al valor exacto que espera el backend.
// ============================================================

const MAPA_ES_A_EN: Record<string, CategoriaEvidencia> = {
    'Frontal': 'FRONTAL',
    'Trasera': 'TRASERA',
    'Lateral': 'LATERAL',
    'Teclado': 'TECLADO',
    'Pantalla': 'PANTALLA',
    'N° Serie': 'NUMERO_SERIE',
    'Nº Serie': 'NUMERO_SERIE',
    'Numero Serie': 'NUMERO_SERIE',
    'Número Serie': 'NUMERO_SERIE',
    'Defecto': 'DEFECTO',
    'Otro': 'OTRO',
};

const CATEGORIAS_VALIDAS = new Set<string>(CATEGORIAS);

export function normalizarCategoria(cat: string | undefined | null): CategoriaEvidencia {
    if (!cat) return 'OTRO';
    if (CATEGORIAS_VALIDAS.has(cat)) return cat as CategoriaEvidencia;
    if (MAPA_ES_A_EN[cat]) return MAPA_ES_A_EN[cat];

    // Fallback: intentar convertir a formato backend
    const upper = cat.toUpperCase().replace(/\s+/g, '_').replace(/[°º]/g, '');
    if (CATEGORIAS_VALIDAS.has(upper)) return upper as CategoriaEvidencia;

    return 'OTRO';
}

export function getCategoriaLabel(cat: string): string {
    const norm = normalizarCategoria(cat);
    return CATEGORIA_LABELS[norm] ?? cat;
}