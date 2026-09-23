// resources/js/pages/software/licencias/components/VerClaveDialog.tsx
import { useEffect, useState } from 'react';
import { Check, Copy, KeyRound, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import licencias from '@/routes/licencias';
import type { Licencia } from '../types';

/**
 * La clave se pide al backend solo al abrir este diálogo (permiso inventario.licencias.ver-clave,
 * queda registro en el log) y se descarta al cerrarlo: no se guarda en el estado de la página.
 */
export function VerClaveDialog({ licencia, open, onOpenChange }: { licencia: Licencia; open: boolean; onOpenChange: (v: boolean) => void }) {
    const [clave, setClave] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copiado, setCopiado] = useState(false);

    useEffect(() => {
        if (!open) {
            setClave(null);
            setError(null);
            setCopiado(false);
            return;
        }
        const controlador = new AbortController();
        fetch(licencias.clave.url(licencia.id), {
            headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
            credentials: 'same-origin',
            signal: controlador.signal,
        })
            .then((r) => {
                if (r.status === 403) throw new Error('No tienes permiso para ver claves de licencia.');
                if (!r.ok) throw new Error('No se pudo obtener la clave.');
                return r.json() as Promise<{ clave: string | null }>;
            })
            .then((d) => setClave(d.clave ?? ''))
            .catch((e: Error) => e.name !== 'AbortError' && setError(e.message));
        return () => controlador.abort();
    }, [open, licencia.id]);

    const copiar = async () => {
        if (!clave) return;
        try {
            await navigator.clipboard.writeText(clave);
            setCopiado(true);
            setTimeout(() => setCopiado(false), 2000);
        } catch {
            /* sin permiso de portapapeles: el usuario puede seleccionarla a mano */
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <KeyRound className="h-4 w-4 text-primary" />
                        Clave de licencia
                    </DialogTitle>
                    <DialogDescription>{licencia.software?.nombre_mostrar || licencia.software?.nombre}</DialogDescription>
                </DialogHeader>

                {error ? (
                    <p className="text-sm text-red-600">{error}</p>
                ) : clave === null ? (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Loader2 className="h-4 w-4 animate-spin" /> Obteniendo clave...
                    </div>
                ) : clave === '' ? (
                    <p className="text-sm text-muted-foreground">Esta licencia no tiene clave registrada.</p>
                ) : (
                    <div className="flex items-center gap-2">
                        <code className="flex-1 select-all break-all rounded-md border bg-muted px-3 py-2 font-mono text-sm">{clave}</code>
                        <Button variant="outline" size="icon" onClick={copiar} title="Copiar">
                            {copiado ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                        </Button>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
