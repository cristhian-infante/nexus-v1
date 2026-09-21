import { useEffect, useRef, useState } from 'react';
import { Search, Loader2, X, User, CreditCard } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export interface UsuarioSeleccionado {
    id: number;
    name: string;
    email: string;
    numero_documento?: string | null;
    nombres?: string | null;
    apellidos?: string | null;
}

interface Props {
    value: UsuarioSeleccionado | null;
    onChange: (usuario: UsuarioSeleccionado | null) => void;
    disabled?: boolean;
    error?: string;
}

export function BuscadorUsuario({ value, onChange, disabled, error }: Props) {
    const [query, setQuery] = useState('');
    const [resultados, setResultados] = useState<UsuarioSeleccionado[]>([]);
    const [buscando, setBuscando] = useState(false);
    const [abierto, setAbierto] = useState(false);
    const [sinResultados, setSinResultados] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // ─────────────────────────────────────────────
    //  BÚSQUEDA CON DEBOUNCE
    // ─────────────────────────────────────────────
    useEffect(() => {
        if (value) return; // Si ya hay un usuario seleccionado, no buscamos

        const delay = setTimeout(() => {
            if (query.length < 2) {
                setResultados([]);
                setSinResultados(false);
                return;
            }

            setBuscando(true);
            fetch(`/inventario/firmas-usuarios/buscar-usuarios?q=${encodeURIComponent(query)}`, {
                headers: {
                    Accept: 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                },
            })
                .then((r) => r.json())
                .then((data) => {
                    setResultados(data);
                    setSinResultados(data.length === 0);
                    setAbierto(true);
                })
                .catch(() => setResultados([]))
                .finally(() => setBuscando(false));
        }, 300);

        return () => clearTimeout(delay);
    }, [query, value]);

    // ─────────────────────────────────────────────
    //  CERRAR AL HACER CLICK FUERA
    // ─────────────────────────────────────────────
    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setAbierto(false);
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    // ─────────────────────────────────────────────
    //  SELECCIONAR
    // ─────────────────────────────────────────────
    const seleccionar = (u: UsuarioSeleccionado) => {
        onChange(u);
        setQuery('');
        setResultados([]);
        setAbierto(false);
    };

    const limpiar = () => {
        onChange(null);
        setQuery('');
        setResultados([]);
        setSinResultados(false);
    };

    // ─────────────────────────────────────────────
    //  RENDER — USUARIO SELECCIONADO
    // ─────────────────────────────────────────────
    if (value) {
        return (
            <div
                className={cn(
                    'flex items-start gap-3 rounded-lg border-2 border-emerald-400 bg-emerald-50/50 p-3',
                    'dark:bg-emerald-950/20 dark:border-emerald-700'
                )}
            >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <User className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium leading-tight truncate">
                        {value.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">{value.email}</p>
                    {value.numero_documento && (
                        <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-muted-foreground">
                            <CreditCard className="h-3 w-3" />
                            DNI: <span className="font-medium">{value.numero_documento}</span>
                        </p>
                    )}
                </div>
                <button
                    type="button"
                    onClick={limpiar}
                    disabled={disabled}
                    className="rounded-full p-1 hover:bg-muted transition-colors"
                >
                    <X className="h-4 w-4" />
                </button>
            </div>
        );
    }

    // ─────────────────────────────────────────────
    //  RENDER — BUSCADOR
    // ─────────────────────────────────────────────
    return (
        <div ref={containerRef} className="relative">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => query.length >= 2 && setAbierto(true)}
                    placeholder="Buscar por DNI, nombre o correo..."
                    className={cn('pl-9 pr-9', error && 'border-red-500')}
                    disabled={disabled}
                    autoFocus
                />
                {buscando && (
                    <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
                )}
            </div>

            {/* Dropdown de resultados */}
            {abierto && (resultados.length > 0 || sinResultados) && (
                <div className="absolute z-50 mt-1 w-full rounded-md border bg-popover shadow-lg max-h-64 overflow-y-auto">
                    {sinResultados ? (
                        <div className="px-3 py-6 text-center text-sm text-muted-foreground">
                            No se encontraron usuarios
                        </div>
                    ) : (
                        resultados.map((u) => (
                            <button
                                key={u.id}
                                type="button"
                                onClick={() => seleccionar(u)}
                                className="flex w-full items-start gap-3 px-3 py-2 text-left hover:bg-muted transition-colors border-b last:border-0"
                            >
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                                    <User className="h-4 w-4 text-muted-foreground" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-medium truncate">{u.name}</p>
                                    <p className="text-xs text-muted-foreground truncate">
                                        {u.email}
                                    </p>
                                    {u.numero_documento && (
                                        <p className="text-xs text-muted-foreground">
                                            DNI: {u.numero_documento}
                                        </p>
                                    )}
                                </div>
                            </button>
                        ))
                    )}
                </div>
            )}

            {query.length > 0 && query.length < 2 && (
                <p className="mt-1 text-xs text-muted-foreground">
                    Escribe al menos 2 caracteres (DNI, nombre o correo)
                </p>
            )}
        </div>
    );
}