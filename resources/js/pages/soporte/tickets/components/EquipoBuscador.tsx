// resources/js/pages/soporte/tickets/components/EquipoBuscador.tsx
import { useEffect, useRef, useState } from 'react';
import { Monitor, Search, X } from 'lucide-react';
import tickets from '@/routes/soporte/tickets';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';

type EquipoOpcion = { id: number; etiqueta: string; descripcion: string };

const ESPERA_BUSQUEDA_MS = 300;

/**
 * Buscador de equipos por etiqueta, serie o modelo para vincular al ticket. Se envía en el <Form>
 * de gestión por el input oculto "equipo_id" (vacío = sin equipo).
 */
export function EquipoBuscador({
    actual,
}: {
    actual: { id: number; etiqueta: string; descripcion?: string } | null;
}) {
    const [elegido, setElegido] = useState<EquipoOpcion | null>(
        actual
            ? {
                  id: actual.id,
                  etiqueta: actual.etiqueta,
                  descripcion: actual.descripcion ?? '',
              }
            : null,
    );
    const [termino, setTermino] = useState('');
    const [resultados, setResultados] = useState<EquipoOpcion[]>([]);
    const [buscando, setBuscando] = useState(false);
    const [abierto, setAbierto] = useState(false);
    const contenedor = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const q = termino.trim();
        if (q.length < 2) {
            setResultados([]);
            return;
        }

        const control = new AbortController();
        const temporizador = setTimeout(() => {
            setBuscando(true);
            fetch(tickets.equipos({ query: { q } }).url, {
                headers: { Accept: 'application/json' },
                credentials: 'same-origin',
                signal: control.signal,
            })
                .then((r) => (r.ok ? r.json() : []))
                .then((datos: EquipoOpcion[]) => setResultados(datos))
                .catch(() => undefined)
                .finally(() => setBuscando(false));
        }, ESPERA_BUSQUEDA_MS);

        return () => {
            clearTimeout(temporizador);
            control.abort();
        };
    }, [termino]);

    // Cerrar la lista al hacer clic fuera
    useEffect(() => {
        const alClic = (e: MouseEvent) => {
            if (
                contenedor.current &&
                !contenedor.current.contains(e.target as Node)
            )
                setAbierto(false);
        };
        document.addEventListener('mousedown', alClic);
        return () => document.removeEventListener('mousedown', alClic);
    }, []);

    const elegir = (equipo: EquipoOpcion) => {
        setElegido(equipo);
        setTermino('');
        setResultados([]);
        setAbierto(false);
    };

    return (
        <div ref={contenedor} className="relative">
            <input type="hidden" name="equipo_id" value={elegido?.id ?? ''} />

            {elegido ? (
                <div className="flex items-center gap-2 rounded-md border bg-muted/30 px-2.5 py-1.5">
                    <Monitor className="size-4 shrink-0 text-primary" />
                    <div className="min-w-0 flex-1">
                        <p className="truncate font-mono text-xs font-semibold">
                            {elegido.etiqueta}
                        </p>
                        {elegido.descripcion && (
                            <p className="truncate text-[11px] text-muted-foreground">
                                {elegido.descripcion}
                            </p>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={() => setElegido(null)}
                        className="rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                        aria-label="Quitar equipo"
                    >
                        <X className="size-3.5" />
                    </button>
                </div>
            ) : (
                <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        value={termino}
                        onChange={(e) => {
                            setTermino(e.target.value);
                            setAbierto(true);
                        }}
                        onFocus={() => setAbierto(true)}
                        placeholder="Etiqueta, serie o modelo…"
                        className="h-9 pl-8 text-sm"
                    />
                    {buscando && (
                        <Spinner className="absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2" />
                    )}
                </div>
            )}

            {abierto && !elegido && termino.trim().length >= 2 && (
                <ul className="absolute z-20 mt-1 max-h-60 w-full overflow-y-auto rounded-md border bg-popover p-1 shadow-lg">
                    {resultados.length === 0 && !buscando && (
                        <li className="px-2 py-2 text-xs text-muted-foreground">
                            Sin coincidencias
                        </li>
                    )}
                    {resultados.map((equipo) => (
                        <li key={equipo.id}>
                            <button
                                type="button"
                                onClick={() => elegir(equipo)}
                                className="w-full rounded px-2 py-1.5 text-left hover:bg-muted"
                            >
                                <span className="block font-mono text-xs font-semibold">
                                    {equipo.etiqueta}
                                </span>
                                <span className="block truncate text-[11px] text-muted-foreground">
                                    {equipo.descripcion}
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
