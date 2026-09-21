// resources/js/pages/dashboard/helpers/index.ts
import { Smartphone, Laptop, Monitor, Printer, Server, Tablet } from 'lucide-react';

// ============================================================
//  ICONOS POR TIPO DE ACTIVO
// ============================================================
export const getTipoIcon = (tipo: string) => {
    const tipoLower = tipo?.toLowerCase() || '';
    if (tipoLower.includes('smartphone') || tipoLower.includes('telefono') || tipoLower.includes('celular')) {
        return Smartphone;
    }
    if (tipoLower.includes('laptop') || tipoLower.includes('notebook') || tipoLower.includes('portatil')) {
        return Laptop;
    }
    if (tipoLower.includes('tablet')) {
        return Tablet;
    }
    if (tipoLower.includes('pc') || tipoLower.includes('computador') || tipoLower.includes('desktop')) {
        return Monitor;
    }
    if (tipoLower.includes('impresora') || tipoLower.includes('printer')) {
        return Printer;
    }
    if (tipoLower.includes('servidor') || tipoLower.includes('server')) {
        return Server;
    }
    return Monitor;
};

// ============================================================
//  ESTADOS DE EQUIPO
//  Fuente de verdad: enum equipos.estado
//  ['DISPONIBLE','ASIGNADO','RESERVADO','INOPERATIVO',
//   'EN_MANTENIMIENTO','EN_REPARACION','INACTIVO']
// ============================================================

/**
 * Devuelve las clases de color (Tailwind) para un badge según el estado.
 */
export const getEstadoColor = (estado: string) => {
    const e = estado?.toUpperCase() || '';

    // OK → verde
    if (['DISPONIBLE', 'ASIGNADO', 'RESERVADO'].includes(e)) {
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800';
    }

    // Advertencia → ámbar
    if (['EN_MANTENIMIENTO', 'EN_REPARACION'].includes(e)) {
        return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800';
    }

    // Crítico → rojo
    if (['INOPERATIVO'].includes(e)) {
        return 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400 dark:border-red-800';
    }

    // Archivado → gris
    if (['INACTIVO'].includes(e)) {
        return 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800/50 dark:text-slate-400 dark:border-slate-700';
    }

    // Fallback
    return 'bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800/50 dark:text-gray-400 dark:border-gray-700';
};

/**
 * Devuelve la etiqueta bonita (para mostrar en UI) de un estado.
 */
export const getEstadoLabel = (estado: string): string => {
    const labels: Record<string, string> = {
        DISPONIBLE: 'Disponible',
        ASIGNADO: 'Asignado',
        RESERVADO: 'Reservado',
        INOPERATIVO: 'Inoperativo',
        EN_MANTENIMIENTO: 'En mantenimiento',
        EN_REPARACION: 'En reparación',
        INACTIVO: 'Inactivo',
    };
    return labels[estado?.toUpperCase()] || estado;
};

// ============================================================
//  FECHAS
// ============================================================

export const formatDate = (date: string) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('es-PE', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

/**
 * Formato corto: "10 sep 2026"
 */
export const formatDateShort = (date: string) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('es-PE', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

// ============================================================
//  DURACIÓN
// ============================================================

/**
 * Formatea la duración entre 2 fechas como:
 * "1 año 3 meses 12 días" | "5 días" | "Menos de 1 día"
 */
export const formatDuration = (start: string, end: string): string => {
    const startDate = new Date(start);
    const endDate = new Date(end);

    let years = endDate.getFullYear() - startDate.getFullYear();
    let months = endDate.getMonth() - startDate.getMonth();
    let days = endDate.getDate() - startDate.getDate();

    if (days < 0) {
        months--;
        const prevMonth = new Date(endDate.getFullYear(), endDate.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    const parts: string[] = [];

    if (years > 0) {
        parts.push(`${years} ${years === 1 ? 'año' : 'años'}`);
    }
    if (months > 0) {
        parts.push(`${months} ${months === 1 ? 'mes' : 'meses'}`);
    }
    if (days > 0) {
        parts.push(`${days} ${days === 1 ? 'día' : 'días'}`);
    }

    if (parts.length === 0) {
        const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays === 0) return 'Menos de 1 día';
        if (diffDays === 1) return '1 día';
        return `${diffDays} días`;
    }

    return parts.join(' ');
};