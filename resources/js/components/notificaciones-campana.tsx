// resources/js/components/notificaciones-campana.tsx
import { router, usePage } from '@inertiajs/react';
import { useCallback, useEffect, useState } from 'react';
import {
    AlarmClock,
    Archive,
    Bell,
    BellRing,
    CheckCheck,
    CircleCheck,
    CircleX,
    ClipboardCheck,
    ClipboardList,
    FileCheck,
    FileUp,
    FileWarning,
    Hand,
    Inbox,
    Lock,
    type LucideIcon,
    MessageCircleQuestion,
    MessageSquare,
    PartyPopper,
    RotateCcw,
    UserCheck,
    UserX,
} from 'lucide-react';
import notificaciones from '@/routes/notificaciones';
import { Button } from '@/components/ui/button';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { Spinner } from '@/components/ui/spinner';
import { useTiempoReal } from '@/hooks/use-tiempo-real';
import type { Auth } from '@/types/auth';
import { cn } from '@/lib/utils';

type Notificacion = {
    id: string;
    tipo: string;
    titulo: string;
    mensaje: string;
    icono: string;
    codigo?: string;
    url: string;
    leida: boolean;
    created_at: string;
};

const ICONOS: Record<string, LucideIcon> = {
    inbox: Inbox,
    'user-check': UserCheck,
    'user-x': UserX,
    hand: Hand,
    'message-square': MessageSquare,
    lock: Lock,
    'message-circle-question': MessageCircleQuestion,
    'circle-check': CircleCheck,
    'rotate-ccw': RotateCcw,
    'bell-ring': BellRing,
    archive: Archive,
    'alarm-clock': AlarmClock,
    'clipboard-check': ClipboardCheck,
    'clipboard-list': ClipboardList,
    'circle-x': CircleX,
    'party-popper': PartyPopper,
    'file-up': FileUp,
    'file-check': FileCheck,
    'file-warning': FileWarning,
};

const relativo = new Intl.RelativeTimeFormat('es-PE', { numeric: 'auto' });

function haceCuanto(iso: string): string {
    const segundos = Math.round((new Date(iso).getTime() - Date.now()) / 1000);
    const abs = Math.abs(segundos);
    if (abs < 60) return 'ahora';
    if (abs < 3600) return relativo.format(Math.round(segundos / 60), 'minute');
    if (abs < 86400)
        return relativo.format(Math.round(segundos / 3600), 'hour');
    return relativo.format(Math.round(segundos / 86400), 'day');
}

/** Token CSRF vigente (cambia al iniciar sesión, por eso se lee en cada pedido). */
const tokenXsrf = () =>
    decodeURIComponent(
        document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/)?.[1] ?? '',
    );

const pedir = async (url: string, method: 'GET' | 'POST' = 'GET') => {
    const respuesta = await fetch(url, {
        method,
        credentials: 'same-origin',
        headers: { Accept: 'application/json', 'X-XSRF-TOKEN': tokenXsrf() },
    });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    return respuesta.json();
};

/**
 * Campana de la cabecera: contador en vivo (Reverb, con respaldo cada minuto) y lista de las
 * últimas notificaciones al abrirla. Al hacer clic se marca como leída y se abre el ticket.
 */
export function NotificacionesCampana() {
    const { auth, notificacionesSinLeer } = usePage<{
        auth: Auth;
        notificacionesSinLeer: number;
    }>().props;
    const [abierta, setAbierta] = useState(false);
    const [lista, setLista] = useState<Notificacion[] | null>(null);
    const [sinLeer, setSinLeer] = useState(notificacionesSinLeer ?? 0);
    const [cargando, setCargando] = useState(false);

    // El contador que llega en cada visita manda (p. ej. tras leer una desde otra pestaña)
    useEffect(
        () => setSinLeer(notificacionesSinLeer ?? 0),
        [notificacionesSinLeer],
    );

    const cargar = useCallback(async () => {
        setCargando(true);
        try {
            const datos = await pedir(notificaciones.index().url);
            setLista(datos.notificaciones);
            setSinLeer(datos.sin_leer);
        } catch {
            // Sin conexión: se deja lo que había
        } finally {
            setCargando(false);
        }
    }, []);

    useTiempoReal({
        canales: [`App.Models.User.${auth.user.id}`],
        evento: 'notificacion.nueva',
        recargar: ['notificacionesSinLeer'],
        respaldoMs: 60_000,
        alRecibir: () => {
            setSinLeer((n) => n + 1);
            if (abierta) void cargar();
            return false; // el contador ya se actualizó: no hace falta recargar la página
        },
    });

    const abrir = (valor: boolean) => {
        setAbierta(valor);
        if (valor) void cargar();
    };

    const irA = async (n: Notificacion) => {
        setAbierta(false);
        if (!n.leida) {
            setSinLeer((c) => Math.max(0, c - 1));
            pedir(notificaciones.leer(n.id).url, 'POST').catch(() => undefined);
        }
        router.visit(n.url);
    };

    const marcarTodas = async () => {
        setSinLeer(0);
        setLista((l) => l?.map((n) => ({ ...n, leida: true })) ?? null);
        await pedir(notificaciones.leerTodas().url, 'POST').catch(
            () => undefined,
        );
    };

    return (
        <Popover open={abierta} onOpenChange={abrir}>
            <PopoverTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="relative size-9"
                    aria-label={
                        sinLeer
                            ? `Notificaciones: ${sinLeer} sin leer`
                            : 'Notificaciones'
                    }
                >
                    <Bell className="size-[18px]" />
                    {sinLeer > 0 && (
                        <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] leading-none font-bold text-white tabular-nums">
                            {sinLeer > 99 ? '99+' : sinLeer}
                        </span>
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent
                align="end"
                className="w-[min(24rem,calc(100vw-2rem))] p-0"
            >
                <div className="flex items-center justify-between border-b px-4 py-2.5">
                    <p className="text-sm font-semibold">Notificaciones</p>
                    {sinLeer > 0 && (
                        <button
                            type="button"
                            onClick={marcarTodas}
                            className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                        >
                            <CheckCheck className="size-3.5" /> Marcar todas
                            como leídas
                        </button>
                    )}
                </div>

                <div className="max-h-[min(28rem,70vh)] overflow-y-auto">
                    {lista === null && cargando ? (
                        <div className="flex justify-center py-10">
                            <Spinner />
                        </div>
                    ) : !lista || lista.length === 0 ? (
                        <div className="flex flex-col items-center gap-2 px-6 py-10 text-center">
                            <span className="flex size-10 items-center justify-center rounded-full bg-muted">
                                <Bell className="size-4 text-muted-foreground" />
                            </span>
                            <p className="text-sm font-medium">Todo al día</p>
                            <p className="text-xs text-muted-foreground">
                                Aquí verás las novedades de tus tickets.
                            </p>
                        </div>
                    ) : (
                        <ul className="divide-y">
                            {lista.map((n) => {
                                const Icono = ICONOS[n.icono] ?? Bell;
                                return (
                                    <li key={n.id}>
                                        <button
                                            type="button"
                                            onClick={() => irA(n)}
                                            className={cn(
                                                'flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-muted/60',
                                                !n.leida && 'bg-primary/[0.04]',
                                            )}
                                        >
                                            <span
                                                className={cn(
                                                    'mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full',
                                                    n.tipo === 'vencido'
                                                        ? 'bg-red-500/10 text-red-600'
                                                        : 'bg-primary/10 text-primary',
                                                )}
                                            >
                                                <Icono className="size-4" />
                                            </span>
                                            <span className="min-w-0 flex-1">
                                                <span className="flex items-baseline justify-between gap-2">
                                                    <span
                                                        className={cn(
                                                            'truncate text-sm',
                                                            !n.leida &&
                                                                'font-semibold',
                                                        )}
                                                    >
                                                        {n.titulo}
                                                    </span>
                                                    <span
                                                        className="shrink-0 text-[11px] text-muted-foreground"
                                                        suppressHydrationWarning
                                                    >
                                                        {haceCuanto(
                                                            n.created_at,
                                                        )}
                                                    </span>
                                                </span>
                                                <span className="mt-0.5 line-clamp-2 block text-xs text-muted-foreground">
                                                    {n.mensaje}
                                                </span>
                                            </span>
                                            {!n.leida && (
                                                <span
                                                    className="mt-2 size-2 shrink-0 rounded-full bg-primary"
                                                    aria-label="Sin leer"
                                                />
                                            )}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
            </PopoverContent>
        </Popover>
    );
}
