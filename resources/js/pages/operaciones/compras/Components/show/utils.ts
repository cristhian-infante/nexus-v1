// pages/operaciones/compras/Components/show/utils.ts

import { CompraItem } from "../../types/compra";

const TIPO_COMPRA_LABEL: Record<string, string> = {
    COMPRA: "Compra",
    DIRECTA: "Compra directa",
    CONCURSO: "Concurso",
    LICITACION: "Licitación",
    ALQUILER: "Alquiler",
};

export const tipoCompraLabel = (tipo?: string | null) =>
    tipo ? TIPO_COMPRA_LABEL[tipo] ?? tipo : "—";

export const formatMeses = (m: number) => `${m} ${m === 1 ? "mes" : "meses"}`;

/** Si todos los items tienen la misma garantía, la devuelve; si varían, uniforme = false */
export function resumenGarantia(items: CompraItem[]) {
    const valores = Array.from(new Set(items.map((i) => i.garantia_meses ?? null)));
    return valores.length <= 1
        ? { uniforme: true, meses: valores[0] ?? null }
        : { uniforme: false, meses: null };
}

export function specsEquipo(item: CompraItem): string[] {
    const m = item.equipo?.modelo;
    if (!m) return [];
    const specs: string[] = [];
    if (m.cpu) specs.push(m.cpu);
    if (m.ram_gb) specs.push(`${m.ram_gb} GB RAM`);
    if (m.ssd_gb) specs.push(`${m.ssd_gb} GB SSD`);
    if (m.disco_duro_gb) specs.push(`${m.disco_duro_gb} GB ${m.tipo_disco_duro ?? "HDD"}`);
    return specs;
}

export function iniciales(nombre: string) {
    return nombre
        .replace(/S\.?A\.?C?\.?|E\.?I\.?R\.?L\.?/gi, "")
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() ?? "")
        .join("");
}

export const ESTADO_EQUIPO_CLASS: Record<string, string> = {
    ASIGNADO: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300",
    DISPONIBLE: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300",
    MANTENIMIENTO: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300",
    BAJA: "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300",
};