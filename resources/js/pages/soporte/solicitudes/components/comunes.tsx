// resources/js/pages/soporte/solicitudes/components/comunes.tsx
import {
    AppWindowMac,
    Bot,
    Database,
    Laptop,
    Mail,
    type LucideIcon,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { EstadoSolicitud } from '../types';

const ESTILOS: Record<EstadoSolicitud, { badge: string; punto: string }> = {
    pend_jefe: {
        badge: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300',
        punto: 'bg-amber-500',
    },
    pend_gerencia: {
        badge: 'border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900 dark:bg-orange-950/60 dark:text-orange-300',
        punto: 'bg-orange-500',
    },
    aprobada: {
        badge: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-300',
        punto: 'bg-sky-500',
    },
    en_atencion: {
        badge: 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300',
        punto: 'bg-indigo-500',
    },
    completada: {
        badge: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300',
        punto: 'bg-emerald-500',
    },
    rechazada: {
        badge: 'border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300',
        punto: 'bg-red-500',
    },
    cancelada: {
        badge: 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400',
        punto: 'bg-slate-400',
    },
};

export function EstadoSolicitudBadge({
    estado,
    etiqueta,
}: {
    estado: EstadoSolicitud;
    etiqueta: string;
}) {
    return (
        <Badge
            variant="outline"
            className={cn('gap-1.5 font-medium', ESTILOS[estado].badge)}
        >
            <span
                className={cn('size-1.5 rounded-full', ESTILOS[estado].punto)}
            />
            {etiqueta}
        </Badge>
    );
}

/** Los cinco bloques de una solicitud: ícono, título y descripción. */
export const BLOQUES: Record<
    'correo' | 'siga' | 'sap' | 'ia' | 'equipo',
    { titulo: string; descripcion: string; icono: LucideIcon }
> = {
    correo: {
        titulo: 'Correo y licencias',
        descripcion: 'Cuenta de correo laboral, Power BI, Project, Visio',
        icono: Mail,
    },
    siga: {
        titulo: 'Accesos a SIGA',
        descripcion: 'Módulos del ERP con su nivel de permiso',
        icono: Database,
    },
    sap: {
        titulo: 'Acceso a SAP',
        descripcion: 'Sociedades y modo de acceso',
        icono: AppWindowMac,
    },
    ia: {
        titulo: 'Cuentas de IA',
        descripcion: 'Claude, ChatGPT, Gemini, Copilot',
        icono: Bot,
    },
    equipo: {
        titulo: 'Equipos y telefonía',
        descripcion: 'Laptop, PC, impresora, tablet, línea o celular',
        icono: Laptop,
    },
};
