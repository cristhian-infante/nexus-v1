// lib/formatters.ts

const MESES = [
    "ene", "feb", "mar", "abr", "may", "jun",
    "jul", "ago", "sep", "oct", "nov", "dic",
];

/**
 * Acepta:
 *   "2026-09-14T05:00:00.000000Z"
 *   "2026-09-14T05:00:00.000Z"
 *   "2026-09-14 05:00:00"
 *   "2026-09-14"
 * Devuelve:
 *   "14 sep 2026"
 */
export function formatFecha(value?: string | null): string {
    if (!value) return "—";

    // Corta a "YYYY-MM-DD"
    const iso = value.slice(0, 10);
    const [anio, mes, dia] = iso.split("-");

    if (!anio || !mes || !dia) return "—";

    const mesIdx = parseInt(mes, 10) - 1;
    if (mesIdx < 0 || mesIdx > 11) return "—";

    return `${parseInt(dia, 10)} ${MESES[mesIdx]} ${anio}`;
}

/**
 * 17700 → "17,700.00"
 */
export function formatMonto(value?: number | string | null): string {
    if (value === null || value === undefined || value === "") return "0.00";

    const n = typeof value === "string" ? parseFloat(value) : value;
    if (isNaN(n)) return "0.00";

    return n.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

export function simboloMoneda(moneda: string): string {
    return moneda === "USD" ? "$" : "S/";
}

export function formatFechaHora(value?: string | null): string {
    if (!value) return "—";

    const d = new Date(value);
    if (isNaN(d.getTime())) return "—";

    const fecha = formatFecha(value);
    const hh = String(d.getUTCHours()).padStart(2, "0");
    const mm = String(d.getUTCMinutes()).padStart(2, "0");

    return `${fecha}, ${hh}:${mm}`;
}
/**
 * Convierte cualquier formato de fecha de Laravel a "YYYY-MM-DD"
 * apto para <input type="date">.
 *
 * Acepta:
 *   "2026-09-14T05:00:00.000000Z"
 *   "2026-09-14T05:00:00.000Z"
 *   "2026-09-14 05:00:00"
 *   "2026-09-14"
 *   null | undefined
 * Devuelve:
 *   "2026-09-14" o ""
 */
export function toDateInput(value?: string | null): string {
    if (!value) return "";
    return value.slice(0, 10);
}