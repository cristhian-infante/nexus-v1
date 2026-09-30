// resources/js/pages/software/licencias/components/LicenciaDetalleDialog.tsx
import { useState } from 'react';
import { usePage } from '@inertiajs/react';
import { ExternalLink, FileText } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import type { Licencia, LicenciasPageProps } from '../types';
import { formatCosto, nombreSoftware } from './Columns';
import { EquiposDeLicencia } from './EquiposDeLicencia';
import {
    formatFecha,
    PuestosUso,
    textoVencimiento,
    VigenciaBadge,
} from './vigencia';

const EXTENSIONES_IMAGEN = /\.(png|jpe?g|gif|webp|bmp|svg)$/i;

type VistaPrevia = { modo: 'imagen' | 'marco'; url: string };

/**
 * Cómo mostrar el archivo enlazado:
 * - Imagen directa → <img>.
 * - Google Drive → su visor /preview (la página normal no se deja incrustar).
 * - SharePoint / OneDrive → visor incrustado (action=embedview).
 * - Cualquier otra URL (p. ej. un PDF directo) → iframe tal cual.
 */
export function vistaPrevia(enlace: string): VistaPrevia | null {
    let url: URL;
    try {
        url = new URL(enlace);
    } catch {
        return null;
    }
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;

    if (EXTENSIONES_IMAGEN.test(url.pathname))
        return { modo: 'imagen', url: url.href };

    const drive =
        url.hostname === 'drive.google.com' &&
        url.pathname.match(/\/file\/d\/([^/]+)/);
    if (drive)
        return {
            modo: 'marco',
            url: `https://drive.google.com/file/d/${drive[1]}/preview`,
        };

    if (
        /(\.sharepoint\.com|onedrive\.live\.com|1drv\.ms)$/i.test(url.hostname)
    ) {
        url.searchParams.set('action', 'embedview');
        return { modo: 'marco', url: url.href };
    }

    return { modo: 'marco', url: url.href };
}

function Dato({
    label,
    children,
}: {
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="mt-0.5 text-sm font-medium break-words">
                {children || '-'}
            </dd>
        </div>
    );
}

function VisorDocumento({ enlace }: { enlace: string }) {
    const [imagenFallo, setImagenFallo] = useState(false);
    const vista = vistaPrevia(enlace);

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-sm font-semibold">
                    <FileText className="size-4 text-muted-foreground" />{' '}
                    Factura / orden
                </p>
                <Button variant="outline" size="sm" asChild>
                    <a href={enlace} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-1.5 size-3.5" /> Abrir en
                        otra pestaña
                    </a>
                </Button>
            </div>

            {!vista ? (
                <p className="rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground">
                    El enlace guardado no es una URL válida.
                </p>
            ) : vista.modo === 'imagen' && !imagenFallo ? (
                <div className="flex max-h-[60vh] justify-center overflow-auto rounded-md border bg-muted/30">
                    <img
                        src={vista.url}
                        alt="Factura u orden de compra"
                        className="max-w-full object-contain"
                        onError={() => setImagenFallo(true)}
                    />
                </div>
            ) : (
                <>
                    <iframe
                        src={vista.url}
                        title="Factura u orden de compra"
                        className="h-[60vh] w-full rounded-md border bg-muted/30"
                        referrerPolicy="no-referrer"
                    />
                    <p className="text-xs text-muted-foreground">
                        Si no se ve, el sitio donde está el archivo no permite
                        mostrarlo aquí o pide iniciar sesión: usa “Abrir en otra
                        pestaña”.
                    </p>
                </>
            )}
        </div>
    );
}

export function LicenciaDetalleDialog({
    licencia,
    open,
    onOpenChange,
}: {
    licencia: Licencia;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    const { tiposLicencia } = usePage<LicenciasPageProps>().props;
    const tipo =
        tiposLicencia.find((t) => t.value === licencia.tipo_licencia)?.label ??
        licencia.tipo_licencia;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className={`max-h-[90vh] overflow-y-auto ${licencia.documento_url ? 'sm:max-w-4xl' : 'sm:max-w-2xl'}`}
            >
                <DialogHeader>
                    <DialogTitle>{nombreSoftware(licencia)}</DialogTitle>
                    <DialogDescription className="flex flex-wrap items-center gap-2">
                        <span>{tipo}</span>
                        <VigenciaBadge vigencia={licencia.vigencia} />
                        <Badge
                            variant={
                                licencia.estado ? 'default' : 'destructive'
                            }
                        >
                            {licencia.estado ? 'Activa' : 'Inactiva'}
                        </Badge>
                    </DialogDescription>
                </DialogHeader>

                <dl className="grid gap-4 sm:grid-cols-3">
                    <Dato label="Puestos usados">
                        <PuestosUso
                            usados={licencia.instalaciones_count ?? 0}
                            total={licencia.cantidad_puestos}
                        />
                    </Dato>
                    <Dato label="Proveedor">{licencia.proveedor}</Dato>
                    {/* Solo licencias antiguas: ahora la factura/orden se registra como enlace */}
                    {licencia.numero_documento && (
                        <Dato label="N° factura / orden">
                            {licencia.numero_documento}
                        </Dato>
                    )}
                    <Dato label="Costo">{formatCosto(licencia)}</Dato>
                    <Dato label="Adquisición">
                        {licencia.fecha_adquisicion &&
                            formatFecha(licencia.fecha_adquisicion)}
                    </Dato>
                    <Dato label="Inicio">
                        {licencia.fecha_inicio &&
                            formatFecha(licencia.fecha_inicio)}
                    </Dato>
                    <Dato label="Vencimiento">
                        {licencia.fecha_vencimiento
                            ? `${formatFecha(licencia.fecha_vencimiento)} · ${textoVencimiento(licencia)}`
                            : 'Sin vencimiento'}
                    </Dato>
                    <Dato label="Clave">
                        {licencia.tiene_clave
                            ? 'Registrada (usa “Ver clave”)'
                            : 'Sin clave'}
                    </Dato>
                    <Dato label="Registrada por">{licencia.creador?.name}</Dato>
                    {licencia.observaciones && (
                        <div className="sm:col-span-3">
                            <Dato label="Observaciones">
                                <span className="font-normal whitespace-pre-line">
                                    {licencia.observaciones}
                                </span>
                            </Dato>
                        </div>
                    )}
                </dl>

                <EquiposDeLicencia licencia={licencia} />

                {licencia.documento_url ? (
                    <VisorDocumento
                        key={licencia.documento_url}
                        enlace={licencia.documento_url}
                    />
                ) : (
                    <p className="rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground">
                        No hay enlace al archivo de la factura u orden. Agrégalo
                        desde “Editar”.
                    </p>
                )}
            </DialogContent>
        </Dialog>
    );
}
